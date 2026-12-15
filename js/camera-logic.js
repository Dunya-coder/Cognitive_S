// CAMERA ANALYSIS — pure aggregation logic (ES5, no DOM). Used by camera-engine.js and the results UI.
// No images or video are stored: only these aggregated counters/percentages.
(function(root) {
  var Logic = {
    MIN_PRESENT_SECONDS: 20, // below this we do not report percentages (not enough data)
    ATT_YAW: 22,             // degrees from calibrated "looking at the screen" pose
    ATT_PITCH: 20,
    SMILE_T: 0.35,
    BROW_T: 0.35,
    BLINK_T: 0.5,
    LONG_CLOSURE_S: 0.8,

    newAcc: function() {
      return { time: 0, present: 0, attentive: 0, closed: 0, blinks: 0, longClosures: 0, smileTime: 0, browTime: 0 };
    },

    // m: { present, attentive, eyesClosed, blink, longClosure, smile, brow } for one analysed frame
    addFrame: function(acc, dt, m) {
      acc.time += dt;
      if (!m.present) return;
      acc.present += dt;
      if (m.attentive) acc.attentive += dt;
      if (m.eyesClosed) acc.closed += dt;
      if (m.blink) acc.blinks += 1;
      if (m.longClosure) acc.longClosures += 1;
      if (m.smile >= Logic.SMILE_T) acc.smileTime += dt;
      if (m.brow >= Logic.BROW_T) acc.browTime += dt;
    },

    pct: function(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; },

    level3: function(value, midAt, highAt) { return value >= highAt ? 'high' : (value >= midAt ? 'mid' : 'low'); },

    // accs: array of accumulators (one per module); returns null if the camera never produced data
    summarize: function(accs) {
      var tot = Logic.newAcc();
      var i, k;
      for (i = 0; i < accs.length; i++) {
        for (k in tot) { if (tot.hasOwnProperty(k)) tot[k] += accs[i][k]; }
      }
      if (tot.time <= 0) return null;

      var valid = tot.present >= Logic.MIN_PRESENT_SECONDS;
      var perModule = [];
      for (i = 0; i < accs.length; i++) {
        perModule.push(accs[i].time >= 5 ? Logic.pct(accs[i].attentive, accs[i].time) : null);
      }
      var out = {
        valid: valid,
        durationSec: Math.round(tot.time),
        presentSec: Math.round(tot.present),
        presencePct: Logic.pct(tot.present, tot.time),
        attentionPct: Logic.pct(tot.attentive, tot.time),
        perModuleAttention: perModule
      };
      if (valid) {
        out.eyeClosurePct = Logic.pct(tot.closed, tot.present);
        out.longClosures = tot.longClosures;
        out.blinksPerMin = Math.round((tot.blinks / (tot.present / 60)) * 10) / 10;
        out.tensionPct = Logic.pct(tot.browTime, tot.present);
        out.positivePct = Logic.pct(tot.smileTime, tot.present);
        out.attentionLevel = out.attentionPct >= 80 ? 'high' : (out.attentionPct >= 55 ? 'mid' : 'low');
        out.fatigueLevel = (out.eyeClosurePct >= 12 || out.longClosures >= 4) ? 'high'
          : ((out.eyeClosurePct >= 6 || out.longClosures >= 2 || out.blinksPerMin >= 28) ? 'mid' : 'low');
        out.tensionLevel = Logic.level3(out.tensionPct, 15, 35);
      }
      return out;
    },

    // returns tip keys (suffix of cam.tip.*) based on camera summary and the Module 1 self-report score (9..36)
    tips: function(cam, m1Score) {
      var tips = [];
      if (cam && cam.valid) {
        if (cam.presencePct < 70) tips.push('frame');
        if (cam.attentionLevel === 'low') tips.push('focus');
        else if (cam.attentionLevel === 'mid') tips.push('focusMid');
        if (cam.fatigueLevel !== 'low') tips.push('rest');
        if (cam.tensionLevel !== 'low') tips.push('tension');
      }
      if (typeof m1Score === 'number' && m1Score >= 16) tips.push('mood');
      if (!tips.length) tips.push('good');
      return tips;
    }
  };
  root.CameraLogic = Logic;
})(typeof window !== 'undefined' ? window : this);
