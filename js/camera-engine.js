// CAMERA ENGINE — opt-in, on-device face analysis during an assessment.
// Uses MediaPipe Face Landmarker (loaded from CDN) in the browser. Video frames never leave the device
// and are never stored; only aggregated numbers (see camera-logic.js) are kept.
(function() {
  var CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  var MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
  var L = window.CameraLogic;

  function median(a) { var s = a.slice().sort(function(x, y) { return x - y; }); return s[Math.floor(s.length / 2)]; }
  function deg(r) { return r * 180 / Math.PI; }

  var Engine = {
    state: 'idle', // idle | loading | calibrating | running
    supported: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
    accs: [], moduleIdx: 0, stream: null, lm: null, raf: 0, lastProc: 0,
    baseYaw: 0, basePitch: 0, calib: [], closedSince: null, onStatus: null,

    emit: function(status, info) { if (typeof this.onStatus === 'function') { try { this.onStatus(status, info); } catch (e) {} } },

    fail: function(code) { this.cleanup(); this.state = 'idle'; this.emit('error', code); },

    start: async function(onStatus) {
      if (this.state !== 'idle') return true;
      this.onStatus = onStatus;
      if (!this.supported) { this.emit('error', 'unsupported'); return false; }
      this.accs = [L.newAcc(), L.newAcc(), L.newAcc(), L.newAcc()];
      this.calib = []; this.closedSince = null; this.lastProc = 0;
      this.state = 'loading';
      this.emit('loading');
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }, audio: false });
      } catch (e) {
        this.fail(e && e.name === 'NotAllowedError' ? 'denied' : (e && e.name === 'NotFoundError' ? 'nocamera' : 'generic'));
        return false;
      }
      if (this.state !== 'loading') { this.cleanup(); return false; } // cancelled while waiting for permission
      var video = document.getElementById('cameraVideo');
      video.srcObject = this.stream;
      try { await video.play(); } catch (e) {}
      try {
        var vision = await import(CDN + '/vision_bundle.mjs');
        var fileset = await vision.FilesetResolver.forVisionTasks(CDN + '/wasm');
        var opts = function(delegate) {
          return { baseOptions: { modelAssetPath: MODEL, delegate: delegate }, runningMode: 'VIDEO', numFaces: 1,
                   outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true };
        };
        try { this.lm = await vision.FaceLandmarker.createFromOptions(fileset, opts('GPU')); }
        catch (gpuErr) { this.lm = await vision.FaceLandmarker.createFromOptions(fileset, opts('CPU')); }
      } catch (e) {
        console.error('Camera model failed to load:', e);
        this.fail('model');
        return false;
      }
      if (this.state !== 'loading') { this.cleanup(); return false; }
      this.state = 'calibrating';
      this.emit('calibrating');
      var self = this;
      this._tick = function(ts) { self.tick(ts); };
      this.raf = requestAnimationFrame(this._tick);
      return true;
    },

    setModule: function(idx) { if (idx >= 0 && idx < 4) this.moduleIdx = idx; },

    tick: function(ts) {
      if (this.state !== 'calibrating' && this.state !== 'running') return;
      this.raf = requestAnimationFrame(this._tick);
      if (ts - this.lastProc < 100) return;
      var video = document.getElementById('cameraVideo');
      if (!video || video.readyState < 2) return;
      var dt = this.lastProc ? Math.min((ts - this.lastProc) / 1000, 0.5) : 0.1;
      this.lastProc = ts;

      var res;
      try { res = this.lm.detectForVideo(video, ts); } catch (e) { return; }
      var present = !!(res && res.faceLandmarks && res.faceLandmarks.length > 0);

      if (!present) {
        this.closedSince = null;
        if (this.state === 'running') {
          L.addFrame(this.accs[this.moduleIdx], dt, { present: false });
          this.emit('noface');
        }
        return;
      }

      // blendshapes -> name map
      var bs = {};
      var cats = (res.faceBlendshapes && res.faceBlendshapes[0] && res.faceBlendshapes[0].categories) || [];
      for (var i = 0; i < cats.length; i++) bs[cats[i].categoryName] = cats[i].score;

      // head pose from the facial transformation matrix (column-major 4x4)
      var yaw = 0, pitch = 0;
      var mat = res.facialTransformationMatrixes && res.facialTransformationMatrixes[0];
      if (mat && mat.data) {
        var d = mat.data;
        yaw = deg(Math.atan2(d[8], d[10]));
        pitch = deg(Math.asin(Math.max(-1, Math.min(1, -d[9]))));
      }

      if (this.state === 'calibrating') {
        this.calib.push({ yaw: yaw, pitch: pitch });
        if (this.calib.length >= 20) {
          this.baseYaw = median(this.calib.map(function(c) { return c.yaw; }));
          this.basePitch = median(this.calib.map(function(c) { return c.pitch; }));
          this.state = 'running';
          this.emit('running');
        }
        return;
      }

      var now = ts / 1000;
      var blinkAvg = ((bs.eyeBlinkLeft || 0) + (bs.eyeBlinkRight || 0)) / 2;
      var closed = blinkAvg > L.BLINK_T;
      var blink = false, longClosure = false;
      if (closed && this.closedSince === null) this.closedSince = now;
      if (!closed && this.closedSince !== null) {
        var dur = now - this.closedSince;
        if (dur >= L.LONG_CLOSURE_S) longClosure = true; else blink = true;
        this.closedSince = null;
      }
      var attentive = Math.abs(yaw - this.baseYaw) <= L.ATT_YAW && Math.abs(pitch - this.basePitch) <= L.ATT_PITCH;
      var smile = ((bs.mouthSmileLeft || 0) + (bs.mouthSmileRight || 0)) / 2;
      var brow = ((bs.browDownLeft || 0) + (bs.browDownRight || 0)) / 2;

      L.addFrame(this.accs[this.moduleIdx], dt, {
        present: true, attentive: attentive && !(closed && this.closedSince !== null && now - this.closedSince > L.LONG_CLOSURE_S),
        eyesClosed: closed, blink: blink, longClosure: longClosure, smile: smile, brow: brow
      });
      this.emit('running', { attentive: attentive });
    },

    cleanup: function() {
      if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
      if (this.stream) { this.stream.getTracks().forEach(function(t) { t.stop(); }); this.stream = null; }
      var video = document.getElementById('cameraVideo');
      if (video) { try { video.pause(); } catch (e) {} video.srcObject = null; }
      if (this.lm) { try { this.lm.close(); } catch (e) {} this.lm = null; }
    },

    // stops the camera and returns the aggregated summary (or null if nothing was analysed)
    stop: function() {
      if (this.state === 'idle') return null;
      var summary = this.state === 'running' || this.accs.some(function(a) { return a.time > 0; }) ? L.summarize(this.accs) : null;
      this.cleanup();
      this.state = 'idle';
      this.emit('stopped');
      return summary;
    }
  };

  window.CameraEngine = Engine;
})();
