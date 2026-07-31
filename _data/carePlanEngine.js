/* ============================================================================
   CARE PLAN ENGINE — compiles a Personalized Post-Loss Care Plan from the
   content matrices, exactly per PRD §6.2.7 (2026-07-31).

   Input profile (from the Personalization Flow Q1–Q5):
     { lossType:  'LP'|'LC'|'LPA'|'LS'|'LI'|'LM'|'LPT'|'LO',   // Q1 (+Q4 merges LS/LI)
       dod:       '2000-12-06',                                 // Q3
       cause:     'illness'|'sudden'|'preparing',               // Q4
       feelings:  ['overwhelmed'|'struggling'|'unsure'|'family'|'info'] } // Q5

   Output: { phase, phaseKey, sections: { emotional:[], practical:[], legal:[] } }
   Each step: { title, timing, phaseRank, score, tags } — ordered by relevance.

   The rules, from the PRD:
   • Q1 routes content: steps tagged with the loss type (or ALL) qualify;
     Pet (LPT) excludes the legal/estate module entirely (§6.2.7.6).
   • Q3 sets the phase (0–72h → Immediate · 3–14d → Early Days ·
     2w–3m → First Weeks · 3m+ → Ongoing) and orders practical steps by
     how close their timing is to the current phase (§6.2.7.8).
   • Q4 adjusts sensitivity: sudden → trauma-aware (TR) steps first;
     illness → caregiver-aware; preparing → preparation flow (§6.2.7.9).
   • Q5 balances systems: overwhelmed → practical foregrounded;
     struggling → emotional; family → children/family (CH, FA) elevated;
     unsure → balanced; info → browse-first behaviour (§6.2.7.10).
   ========================================================================= */
(function () {
    'use strict';

    var PHASES = [
        { key: 'immediate',   label: 'Immediate',   maxDays: 3 },
        { key: 'early-days',  label: 'Early Days',  maxDays: 14 },
        { key: 'first-weeks', label: 'First Weeks', maxDays: 92 },
        { key: 'ongoing',     label: 'Ongoing',     maxDays: Infinity }
    ];

    /* a step's timing text → rough phase rank (0 immediate … 3 ongoing) */
    function timingRank(t) {
        t = (t || '').toLowerCase();
        if (/24|48|72|hour|час|immediate|веднага|първите дни|first days|first hours/.test(t)) return 0;
        if (/week|седмиц|3 days|first 2|10 days/.test(t)) return 1;
        if (/month|месец|weeks/.test(t)) return 2;
        return 3;
    }

    function phaseFor(dod) {
        var days = Math.floor((Date.now() - new Date(dod).getTime()) / 86400000);
        for (var i = 0; i < PHASES.length; i++) if (days <= PHASES[i].maxDays) {
            return { key: PHASES[i].key, label: PHASES[i].label, days: days, rank: i };
        }
        var last = PHASES[PHASES.length - 1];
        return { key: last.key, label: last.label, days: days, rank: 3 };
    }

    function scoreStep(step, profile, phase) {
        var tagsP = step.lossPrimary || [], tagsC = step.context || [];
        /* Q1 gate: step must apply to this loss (or to any) */
        var lt = profile.lossType || 'LO';
        if (tagsP.length && tagsP.indexOf('ALL') === -1 && tagsP.indexOf(lt) === -1) return -1;
        var score = 0;
        /* specific beats generic */
        if (tagsP.indexOf(lt) > -1) score += 30;
        /* Q3: phase fit — steps whose window is NOW rank first; overdue
           immediate steps stay high (they are still unmet obligations) */
        var tr = timingRank(step.timing);
        score += tr === phase.rank ? 25 : tr < phase.rank ? 15 - (phase.rank - tr) * 3 : 10 - (tr - phase.rank) * 5;
        /* Q4 sensitivity */
        if (profile.cause === 'sudden' && tagsC.indexOf('TR') > -1) score += 20;
        if (profile.cause === 'illness' && tagsC.indexOf('FA') > -1) score += 8;
        /* Q5 emphasis */
        var f = profile.feelings || [];
        if (f.indexOf('family') > -1 && (tagsC.indexOf('CH') > -1 || tagsC.indexOf('FA') > -1)) score += 15;
        if (f.indexOf('overwhelmed') > -1 && tagsC.indexOf('PR') > -1) score += 10;
        if (tagsC.indexOf('ENTRY') > -1) score += 5;   /* designed entry points come first */
        return score;
    }

    window.paBuildCarePlan = function (profile) {
        var data = window.PA_POSTLOSS;
        if (!data || !profile || !profile.dod) return null;
        var phase = phaseFor(profile.dod);
        var out = { phase: phase.label, phaseKey: phase.key, days: phase.days,
                    sections: { emotional: [], practical: [], legal: [] } };
        ['emotional', 'practical', 'legal'].forEach(function (sysKey) {
            /* Q1: pets have no legal/estate module (§6.2.7.6) */
            if (sysKey === 'legal' && profile.lossType === 'LPT') return;
            (data[sysKey] && data[sysKey].sections || []).forEach(function (sec) {
                (sec.steps || []).forEach(function (st) {
                    var s = scoreStep(st, profile, phase);
                    if (s < 0) return;
                    out.sections[sysKey].push({
                        title: st.title, timing: st.timing, section: sec.title,
                        score: s, phaseRank: timingRank(st.timing),
                        articles: (st.articles || []).slice(0, 3)
                    });
                });
            });
            out.sections[sysKey].sort(function (a, b) { return b.score - a.score; });
        });
        /* Q5 balance: how many steps each system contributes to the плана */
        var f = profile.feelings || [];
        var quota = { emotional: 4, practical: 5, legal: 5 };            /* unsure/balanced */
        if (f.indexOf('overwhelmed') > -1) quota = { emotional: 3, practical: 6, legal: 5 };
        if (f.indexOf('struggling') > -1)  quota = { emotional: 6, practical: 4, legal: 3 };
        if (f.indexOf('info') > -1)        quota = { emotional: 3, practical: 3, legal: 3 };
        ['emotional', 'practical', 'legal'].forEach(function (k) {
            out.sections[k] = out.sections[k].slice(0, quota[k]);
        });
        return out;
    };
})();
