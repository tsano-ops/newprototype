/* ============================================================================
   POST-LOSS SUPPORT & GUIDANCE — renders the real content matrices
   Violetka 2026-07-30. Data: _data/postLossContent.js (generated from
   docs/spec/post-loss/CM_*.csv). Spec: docs/spec/3_post_loss_support.md §6.5–6.6.

   Three step systems — Emotional · Practical · Legal & Administrative — each a
   set of sections → steps → article topics. Everything is collapsed by default
   (§6.5.6: "the category grid must feel calm and readable"): a section row shows
   its step count, a step row shows its timing phase line, and only an opened
   step reveals its instructions and article list.

   Reuses the page's existing browse components (.browse-section,
   .resource-card, .resource-title, .resource-meta …) instead of inventing a
   second card language.
   ========================================================================= */
(function () {
    'use strict';

    /* Brand Book tints — chosen by the book's own semantics, not by taste:
       Blush = empathy & care · Sand = warmth & grounding · Lavender = trust &
       tranquillity. Scoped to Post-Loss + the Memorial / Life Story / Care Plan
       tabs (Violetka 2026-07-30); the rest of the platform is untouched. */
    var TINT = { emotional: 'blush', practical: 'sand', legal: 'lavender' };
    var RULE = { emotional: '#F6DADD', practical: '#EADDCB', legal: '#E9E3F6' };
    /* Thin-line icons from the brand icon family: Care · Organize · Documents */
    var ICON = {
        emotional: '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg>',
        practical: '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
        legal:     '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>'
    };

    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    /* Row-scale liquid-glass status circle — gradient ring is the inline SVG
       outline (canonical status-circle chassis), never a CSS border. */
    var RING_SVG = '<svg class="pl-status-outline" viewBox="0 0 30 30" fill="none">'
        + '<defs><linearGradient id="plRing" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">'
        + '<stop offset="0" stop-color="#FFFFFF"/><stop offset="0.133" stop-color="#FFFFFF" stop-opacity="0"/>'
        + '<stop offset="0.856" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF"/>'
        + '</linearGradient></defs>'
        + '<circle cx="15" cy="15" r="14.5" stroke="url(#plRing)" stroke-width="1"/></svg>';
    var CHECK_SVG = '<svg class="pl-status-check" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
    var PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1Z"/></svg>';

    function statusCircleHtml() {
        return '<span class="pl-step-status" data-act="done" title="Mark as Done">'
            + RING_SVG + CHECK_SVG + '</span>';
    }

    /* ── ⋯ menu — the canonical .doc-dropdown pad (7 locked values), appended
       to BODY so its backdrop-filter sees the clean page background. Items are
       .dd-row (label pulls left, white circle reveals under the icon). ── */
    var ICONS = {
        done:     '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
        pin:      '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1Z"/></svg>',
        assign:   '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
        reminder: '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
        remove:   '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
    };

    var openMenu = null;
    function closeStepMenu() {
        if (!openMenu) return;
        openMenu.el.remove();
        document.removeEventListener('click', openMenu.onDoc, true);
        window.removeEventListener('scroll', closeStepMenu, true);
        window.removeEventListener('resize', closeStepMenu);
        openMenu = null;
    }

    function ddRow(act, label, icon) {
        return '<div class="dd-row" data-act="' + act + '">'
            + '<span class="dd-row-label">' + label + '</span>'
            + '<span class="dd-row-icon">' + icon + '</span>'
            + '</div>';
    }

    function openStepMenu(step, anchor) {
        closeStepMenu();
        var done = step.classList.contains('is-done');
        var pinned = step.classList.contains('is-pinned');
        var removed = step.classList.contains('is-removed');
        var pad = document.createElement('div');
        pad.className = 'doc-dropdown open';
        pad.innerHTML =
              '<div class="doc-dropdown-trigger-row"><span class="doc-menu-inner">'
            + '<span class="doc-menu-dots"><span></span><span></span><span></span></span>'
            + '</span></div>'
            + ddRow('done', done ? 'Undo Done' : 'Mark as Done', ICONS.done)
            + ddRow('pin', pinned ? 'Unpin' : 'Pin', ICONS.pin)
            + ddRow('assign', 'Assign', ICONS.assign)
            + ddRow('reminder', 'Reminder', ICONS.reminder)
            + ddRow('remove', removed ? 'Restore' : 'Remove', ICONS.remove);
        document.body.appendChild(pad);
        var r = anchor.getBoundingClientRect();
        /* right-align the pad's trigger slot over the row's ⋯ */
        pad.style.top = (r.top - 10) + 'px';
        pad.style.left = (r.right + 10 - 150) + 'px';
        pad.querySelector('.doc-dropdown-trigger-row').addEventListener('click', closeStepMenu);
        pad.addEventListener('click', function (e) {
            var row = e.target.closest('.dd-row');
            if (!row) return;
            var act = row.getAttribute('data-act');
            if (act === 'done') step.classList.toggle('is-done');
            if (act === 'pin') step.classList.toggle('is-pinned');
            if (act === 'remove') step.classList.toggle('is-removed');
            /* assign & reminder wire to PA.assignments / reminders in Phase 1 */
            closeStepMenu();
        });
        var onDoc = function (e) { if (!pad.contains(e.target)) closeStepMenu(); };
        setTimeout(function () { document.addEventListener('click', onDoc, true); }, 0);
        window.addEventListener('scroll', closeStepMenu, true);
        window.addEventListener('resize', closeStepMenu);
        openMenu = { el: pad, onDoc: onDoc };
    }

    /* Loss-type / context codes → readable chips (PA_POSTLOSS_CODES) */
    function chips(codes, dict) {
        if (!codes || !codes.length) return '';
        return codes.map(function (c) {
            var label = (dict && dict[c]) || c;
            return '<span class="pl-chip">' + esc(label) + '</span>';
        }).join('');
    }

    function stepHtml(sys, sIdx, stIdx, step) {
        var codes = window.PA_POSTLOSS_CODES || {};
        var arts = step.articles || [];
        var body = '';

        if (step.instructions) {
            body += '<p class="pl-step-instructions">' + esc(step.instructions) + '</p>';
        }
        if (arts.length) {
            body += '<div class="pl-article-list">';
            arts.forEach(function (a) {
                body += '<a class="pl-article" href="post-loss-article.html?title='
                     + encodeURIComponent(a.title) + '&system=' + sys + '">'
                     + '<span class="pl-article-title">' + esc(a.title) + '</span>'
                     + '<span class="pl-article-meta">2–4 min read</span>'
                     + '</a>';
            });
            body += '</div>';
        }
        if (!body) {
            body = '<p class="pl-step-instructions pl-muted">Guidance for this step is being written.</p>';
        }

        var meta = [];
        if (step.timing) meta.push(esc(step.timing));
        if (arts.length) meta.push(arts.length + (arts.length === 1 ? ' article' : ' articles'));

        return '<div class="pl-step" data-sys="' + sys + '" data-s="' + sIdx + '" data-st="' + stIdx + '">'
            + '<div class="pl-step-head" role="button" tabindex="0">'
            +   statusCircleHtml()
            +   '<span class="pl-step-text">'
            +     '<span class="pl-step-title">' + esc(step.title) + '</span>'
            +     (meta.length ? '<span class="pl-step-phase">' + meta.join(' · ') + '</span>' : '')
            +   '</span>'
            +   '<span class="pl-step-pin">' + PIN_SVG + '</span>'
            +   '<span class="pl-step-dots" data-act="menu">'
            +     '<span class="doc-menu-dots"><span></span><span></span><span></span></span>'
            +   '</span>'
            +   '<span class="pl-chevron"></span>'
            + '</div>'
            + '<div class="pl-step-body">'
            +   (step.lossPrimary && step.lossPrimary.length
                    ? '<div class="pl-chips">' + chips(step.lossPrimary, codes.lossTypes)
                      + chips(step.context, codes.contexts) + '</div>' : '')
            +   body
            + '</div>'
            + '</div>';
    }

    function sectionHtml(sys, idx, section) {
        var steps = section.steps || [];
        var arts = steps.reduce(function (n, s) { return n + (s.articles || []).length; }, 0);
        var meta = steps.length + (steps.length === 1 ? ' step' : ' steps')
                 + (arts ? ' · ' + arts + (arts === 1 ? ' article' : ' articles') : '');
        return '<div class="pl-section" data-sys="' + sys + '" data-s="' + idx + '">'
            + '<div class="pl-section-head" role="button" tabindex="0">'
            +   '<span class="pl-section-title">' + esc(section.title) + '</span>'
            +   '<span class="pl-section-meta">' + meta + '</span>'
            +   '<span class="pl-chevron"></span>'
            + '</div>'
            + '<div class="pl-section-body">'
            +   steps.map(function (st, i) { return stepHtml(sys, idx, i, st); }).join('')
            + '</div>'
            + '</div>';
    }

    function systemHtml(key, sys) {
        var sections = sys.sections || [];
        var steps = sections.reduce(function (n, s) { return n + s.steps.length; }, 0);
        var arts = sections.reduce(function (n, s) {
            return n + s.steps.reduce(function (m, st) { return m + (st.articles || []).length; }, 0);
        }, 0);
        var count = steps + (steps === 1 ? ' step' : ' steps')
                  + (arts ? ' · ' + arts + (arts === 1 ? ' article' : ' articles') : '');
        return '<div class="glass-card browse-section pl-system brand-surface" data-section="' + key + '"'
            + ' data-tint="' + TINT[key] + '">'
            + '<div class="pl-system-head">'
            +   '<span class="brand-medallion">' + ICON[key] + '</span>'
            +   '<span class="pl-system-id">'
            +     '<h2 class="brand-title">' + esc(sys.label) + (key !== 'emotional' ? ' <span class="pa-country-chip">For Bulgaria</span>' : '') + '</h2>'
            +     '<span class="brand-rule" style="color:' + RULE[key] + '"></span>'
            +     '<span class="browse-section-count">' + count + '</span>'
            +   '</span>'
            + '</div>'
            + sections.map(function (s, i) { return sectionHtml(key, i, s); }).join('')
            + '</div>';
    }

    function render(mount) {
        var data = window.PA_POSTLOSS;
        if (!mount || !data) return;
        mount.innerHTML = ['emotional', 'practical', 'legal']
            .filter(function (k) { return data[k]; })
            .map(function (k) { return systemHtml(k, data[k]); })
            .join('');
        wire(mount);
    }

    function wire(root) {
        root.addEventListener('click', function (e) {
            /* row actions never expand/collapse the step */
            var status = e.target.closest('.pl-step-status');
            if (status) {
                e.stopPropagation();
                status.closest('.pl-step').classList.toggle('is-done');
                return;
            }
            var dots = e.target.closest('.pl-step-dots');
            if (dots) {
                e.stopPropagation();
                openStepMenu(dots.closest('.pl-step'), dots);
                return;
            }
            var sh = e.target.closest('.pl-section-head');
            if (sh) { sh.parentElement.classList.toggle('open'); return; }
            var st = e.target.closest('.pl-step-head');
            if (st) {
                var step = st.parentElement;
                /* Opening a step marks it Active — the spec's Pending → Active
                   transition happens the moment the user expands it (§6.6.3.3). */
                step.classList.toggle('open');
                if (step.classList.contains('open')) step.classList.add('is-active');
            }
        });
        root.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            var h = e.target.closest('.pl-section-head, .pl-step-head');
            if (h) { e.preventDefault(); h.click(); }
        });
    }

    window.paRenderPostLossContent = render;
    /* Shared step-row atoms — the Personalized Plan page (and any future step
       surface) reuses the SAME status circle + ⋯ menu, never a copy. */
    window.PA_PL = {
        statusCircleHtml: statusCircleHtml,
        openStepMenu: openStepMenu,
        closeStepMenu: closeStepMenu,
        pinSvg: PIN_SVG
    };

    function boot() {
        var mount = document.getElementById('plContentMount');
        if (mount) render(mount);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
