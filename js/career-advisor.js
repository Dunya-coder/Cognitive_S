// CAREER & ROOT-CAUSE ADVISOR — pure deterministic logic (ES5, no DOM).
// 1) Recommends top 3 career clusters based on cognitive dimensions + M3 style.
// 2) Identifies cross-module reasons why any abilities scored lower and gives actionable tips.
(function(root) {
  var CAREERS = [
    {
      id: 'it',
      weights: { logicalReasoning: 0.40, workingMemory: 0.25, cognitiveFlexibility: 0.20, attentionFocus: 0.15 },
      styleBonus: { A: 5, B: 2, C: 2, D: 0 }
    },
    {
      id: 'eng',
      weights: { logicalReasoning: 0.35, attentionFocus: 0.25, decisionStability: 0.25, workingMemory: 0.15 },
      styleBonus: { A: 4, B: 5, C: 0, D: 2 }
    },
    {
      id: 'med',
      weights: { attentionFocus: 0.35, workingMemory: 0.30, decisionStability: 0.25, logicalReasoning: 0.10 },
      styleBonus: { A: 3, B: 5, C: 0, D: 2 }
    },
    {
      id: 'econ',
      weights: { cognitiveFlexibility: 0.30, decisionStability: 0.30, logicalReasoning: 0.25, workingMemory: 0.15 },
      styleBonus: { A: 5, B: 3, C: 3, D: 0 }
    },
    {
      id: 'design',
      weights: { cognitiveFlexibility: 0.45, attentionFocus: 0.25, environmentalComfort: 0.15, workingMemory: 0.15 },
      styleBonus: { A: 3, B: 1, C: 5, D: 0 }
    },
    {
      id: 'edu',
      weights: { decisionStability: 0.35, attentionFocus: 0.30, workingMemory: 0.20, cognitiveFlexibility: 0.15 },
      styleBonus: { A: 3, B: 4, C: 2, D: 3 }
    }
  ];

  var Advisor = {
    recommendCareers: function(session) {
      if (!session || !session.dimensions) return [];
      var d = session.dimensions;
      var style = (session.module3 && session.module3.dominantStyle) || 'A';

      var scored = CAREERS.map(function(c) {
        var total = 0;
        var k;
        for (k in c.weights) {
          if (c.weights.hasOwnProperty(k)) {
            total += (Number(d[k]) || 0) * c.weights[k];
          }
        }
        total += (c.styleBonus[style] || 0);
        var pct = Math.max(0, Math.min(99, Math.round(total)));
        return { id: c.id, matchPct: pct };
      });

      scored.sort(function(a, b) { return b.matchPct - a.matchPct; });
      return scored.slice(0, 3);
    },

    // Returns { weakDimensions: [...], causes: [ { code, severity } ] }
    analyzeWeaknesses: function(session) {
      if (!session) return { weakDimensions: [], causes: [] };
      var d = session.dimensions || {};
      var m1 = session.module1 || {};
      var m2 = session.module2 || {};
      var m3 = session.module3 || {};
      var m4 = session.module4 || {};
      var cam = session.camera;

      var weakDimensions = [];
      var dimOrder = ['logicalReasoning', 'workingMemory', 'attentionFocus', 'cognitiveFlexibility', 'decisionStability', 'environmentalComfort'];
      for (var i = 0; i < dimOrder.length; i++) {
        var k = dimOrder[i];
        if (typeof d[k] === 'number' && d[k] < 65) weakDimensions.push(k);
      }

      var causes = [];
      // 1. Psychological stress, anxiety or poor sleep (Module 1)
      if (typeof m1.score === 'number' && m1.score >= 16) {
        causes.push({ code: 'stress', severity: m1.score >= 26 ? 'high' : 'mid' });
      }
      // 2. Microclimate discomfort (Module 4)
      if (typeof m4.discomfortScore === 'number' && m4.discomfortScore >= 12) {
        causes.push({ code: 'microclimate', severity: m4.discomfortScore >= 20 ? 'high' : 'mid', factor: m4.dominantFactor });
      }
      // 3. External distractions / stimulants (M1 Q10 covariate)
      if (typeof m1.covariateStimulant === 'number' && m1.covariateStimulant >= 2) {
        causes.push({ code: 'distraction', severity: 'mid' });
      }
      // 4. Camera-observed attention drop or eye fatigue
      if (cam && cam.valid && (cam.attentionLevel !== 'high' || cam.fatigueLevel !== 'low')) {
        causes.push({ code: 'camera', severity: (cam.attentionLevel === 'low' || cam.fatigueLevel === 'high') ? 'high' : 'mid' });
      }
      // 5. Analytical / multi-step working memory difficulty (Module 2)
      if (typeof m2.score === 'number' && m2.score < 15) {
        causes.push({ code: 'multistep', severity: m2.score < 8 ? 'high' : 'mid' });
      }
      // 6. Decision-making hesitation / low flexibility (Module 3)
      if (typeof m3.score === 'number' && m3.score <= 22) {
        causes.push({ code: 'flexibility', severity: 'mid' });
      }

      if (!causes.length) {
        causes.push({ code: 'strong', severity: 'low' });
      }
      return { weakDimensions: weakDimensions, causes: causes };
    }
  };

  root.CareerAdvisor = Advisor;
})(typeof window !== 'undefined' ? window : this);
