/* ============================================================================
   ADD RECORD — ONE canonical creation flow for every record type
   Violetka 2026-07-30. XD: Assets & Liabilities → Add Asset (10 screens).
   Spec: docs/product/feature-specs/add-record-flow.md

   Step 1  Mode    — Quick Add / Full Setup            (skipped if mode known)
   Step 2  Scope   — Category / Subcategory resolver    (asks ONLY what the
                     entry point could not tell it — see altitude rule)
   Step 3  Cards   — Quick Add = the Basic Info card + Save
                     Full Setup = every card, one per step, with the record's
                     own progress bar, "Skip for Later" and Continue.

   Call sites:
     window.openAddAssetForm()          — assets.html, Assets pane
     window.openAddLiabilityForm()      — assets.html, Liabilities pane
     window.openAddFamilyForm()         — family.html
     window.openAddNetworkForm()        — network.html
     window.openAddPersonForm()         — anywhere: asks Family vs Network
     window.paAddRecord(cfg)            — generic: {kind, dir, category,
                                          subcategory, mode}
   ========================================================================= */
(function () {
    'use strict';

    var CREATED_KEY = 'planafter:createdAssets:v1';
    var ST = null;

    /* Icons — reused verbatim from onboarding/success.html (canonical) */
    var ICON_CLOCK = '<svg xmlns="http://www.w3.org/2000/svg" width="21.5" height="21.5" viewBox="0 0 21.5 21.5"><path d="M13,6.333V13h5m5,0A10,10,0,1,1,13,3,10,10,0,0,1,23,13Z" transform="translate(-2.25 -2.25)" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>';
    var ICON_INFO = '<svg xmlns="http://www.w3.org/2000/svg" width="21.5" height="21.5" viewBox="0 0 21.5 21.5"><path d="M12.167,12.167l.046-.022a.833.833,0,0,1,1.181.947l-.787,3.151a.833.833,0,0,0,1.181.948l.046-.023M23,13A10,10,0,1,1,13,3,10,10,0,0,1,23,13ZM13,8.833h.009v.009H13Z" transform="translate(-2.25 -2.25)" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>';
    var ARROW_SVG = '<svg class="ei-save-btn-arrow" width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l7 7-7 7"/></svg>';

    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function S() { return window.PA_SCHEMA; }

    /* ─────────────────────────── OPEN / CLOSE ───────────────────────────── */
    /* Семейните person записи НЕ минават през този wizard — единната порта
       paOpenQuickCreate (spec RECORD_CREATE_FLOW v1 §2.4, A4: един двигател).
       Групата (sub) става preset Layer 1. Връща true при делегация. */
    var SUB_TO_LSC = {
        'Spouse / Partner':         'Spouses / Partners',
        'Former Spouse / Partners': 'Former Partner / Spouse',
        'Children':                 'Children',
        'Parents':                  'Parents',
        'Siblings':                 'Siblings',
        'Grandparents':             'Grandparents',
        'Grandchildren':            'Grandchildren',
        'Pets':                     'Pets',
        'Extended Family':          'Other'
    };
    function delegateFamilyCreate() {
        if (!ST || ST.kind !== 'person') return false;
        var dir = ST.dir || (ST.category === 'Network' ? 'network'
                          : ST.category === 'Family' ? 'family' : null);
        if (dir !== 'family') return false;
        if (typeof window.paOpenQuickCreate !== 'function') return false;
        var layer1 = ST.sub ? (SUB_TO_LSC[ST.sub] || ST.sub) : null;
        unmount();
        window.paOpenQuickCreate({
            presetLayer1: layer1,
            lockLayer1: !!layer1,
            origin: 'header'
        });
        return true;
    }

    function openAddRecord(cfg) {
        cfg = cfg || {};
        if (!S()) { console.warn('[paAddRecord] PA_SCHEMA missing — include _data/recordSchema.js'); return; }
        ST = {
            trigger: cfg.trigger || null,           // the element that opened it
            kind: cfg.kind || 'asset',              // asset | liability | person
            dir: cfg.dir || null,                   // person: family | network
            category: cfg.category || null,
            sub: cfg.subcategory || null,
            /* locked by the entry point (pane / page), not by the user's pick */
            lockCategory: !!(cfg.category || (cfg.kind === 'person' && cfg.dir)),
            lockSub: !!cfg.subcategory,
            mode: cfg.mode || null,                 // quick | full
            step: null,
            cards: null,
            cardIdx: 0,
            data: {},
            dirty: false
        };
        if (delegateFamilyCreate()) return;
        ST.step = ST.mode ? 'cards' : 'mode';
        if (ST.step === 'cards') prepareCards();
        mount();
        render();
        setTimeout(scrollToCard, 60);   // bring the expanded card into view
    }

    function titleFor() {
        if (ST.kind === 'liability') return 'Add Liability';
        if (ST.kind === 'asset') return 'Add Asset';
        if (ST.dir === 'family') return 'Add Family Member';
        if (ST.dir === 'network') return 'Add Network Contact';
        return 'Add Person';
    }

    /* Noun used in the Full Setup subtitle — never a generic "record" */
    function recordNoun() {
        if (ST.kind === 'liability') return 'liability';
        if (ST.kind === 'asset') return 'asset';
        if (ST.dir === 'network') return 'contact';
        if (ST.dir === 'family') return ST.sub === 'Pets' ? 'pet record' : 'family member';
        return 'person record';
    }

    /* ── WHERE the form opens ────────────────────────────────────────────────
       Violetka 2026-07-30: „формата се отваря НАДОЛУ — не е ВЪРХУ дашборда“.
       This is the canonical Entry-Creation-Form-Card behaviour: the trigger's
       dashed row + plus circle hide, the label stays, and the card expands IN
       PLACE inside the 600 middle column. No overlay, no blur, no scroll-lock.
       Anchor per page:
         assets.html   → the visible pane's .aa-add-cta (List View / All Active)
         family.html   → #fmAddSection (hide .fm-add-row, keep the label)
         network.html  → after the rendered directory ([data-net-mount])
       Fallback: the end of the middle column.                                */
    function resolveAnchor() {
        if (ST.kind === 'asset' || ST.kind === 'liability') {
            var pane = document.querySelector('.aa-pane[data-aa-pane="'
                + (ST.kind === 'liability' ? 'liabilities' : 'assets') + '"]');
            if (pane) {
                /* The form opens WHERE THE TRIGGER IS.
                   • dashed "Add Asset" CTA (All Active grid, bottom) → in place:
                     its line + plus hide, the card takes their place
                   • "+" in the tabs row (top) → at the top of the visible view,
                     directly under the tabs — the user clicked up there        */
                var fromCta = ST.trigger && ST.trigger.closest ? ST.trigger.closest('.aa-add-cta') : null;
                if (fromCta) return { host: fromCta, hide: fromCta.querySelector('.aa-add-cta-line'),
                                      keepTitle: fromCta.querySelector('.aa-add-cta-title') };
                var view = [].slice.call(pane.querySelectorAll('.aa-section-list, .aa-grid-view'))
                    .filter(function (v) { return v.offsetParent !== null; })[0];
                if (view) return { host: view, hide: null, keepTitle: null, insertFirst: true };
                var cta = [].slice.call(pane.querySelectorAll('.aa-add-cta'))
                    .filter(function (c) { return c.offsetParent !== null; })[0];
                if (cta) return { host: cta, hide: cta.querySelector('.aa-add-cta-line'),
                                  keepTitle: cta.querySelector('.aa-add-cta-title') };
            }
        }
        if (ST.kind === 'person' && ST.dir !== 'network') {
            var sec = document.getElementById('fmAddSection');
            if (sec) return { host: sec, hide: sec.querySelector('.fm-add-row'),
                              keepTitle: sec.querySelector('.fm-add-label') };
        }
        var netMount = document.querySelector('[data-net-mount]');
        if (ST.kind === 'person' && ST.dir === 'network' && netMount) {
            return { host: netMount.parentElement, hide: null, keepTitle: null, after: netMount };
        }
        /* Generic: open where the trigger lives — right after its dashboard
           card (e.g. Key People "Add Contact or Record", 2026-08-03). */
        if (ST.trigger && ST.trigger.closest) {
            var dashCard = ST.trigger.closest('.dashboard-card');
            if (dashCard && dashCard.parentNode) {
                return { host: dashCard.parentNode, hide: null, keepTitle: null, after: dashCard };
            }
        }
        return { host: visibleColumn(), hide: null, keepTitle: null };
    }
    /* The middle column that is actually on screen right now */
    function visibleColumn() {
        var cands = ['.aa-content-zone', '.middle-col', '.page.active', 'main'];
        for (var i = 0; i < cands.length; i++) {
            var el = document.querySelector(cands[i]);
            if (el && el.offsetParent !== null) return el;
        }
        return document.body;
    }

    function mount() {
        unmount();                                  // never two open at once
        var a = resolveAnchor();
        /* Anchor must be on screen — a hidden pane would swallow the card */
        if (!a.host || a.host.offsetParent === null) {
            a = { host: visibleColumn(), hide: null, keepTitle: null };
        }
        ST.anchor = a;
        var wrap = document.createElement('div');
        wrap.id = 'parHost';
        wrap.className = 'par-host';
        wrap.innerHTML = '<div class="par-card par-inline" role="group" aria-labelledby="parTitle">'
            + '<button class="ef-form-close par-close" type="button" aria-label="Close"></button>'
            + '<div class="par-body"></div>'
            + '</div>';
        if (a.after && a.after.parentNode) a.after.parentNode.insertBefore(wrap, a.after.nextSibling);
        else if (a.insertFirst) a.host.insertBefore(wrap, a.host.firstChild);
        else a.host.appendChild(wrap);
        if (a.hide) a.hide.style.display = 'none';
        /* The CTA's own "Add Asset" heading would duplicate the card title */
        if (a.keepTitle) a.keepTitle.style.display = 'none';
        wrap.querySelector('.par-close').addEventListener('click', requestClose);
        document.addEventListener('keydown', escClose);
    }

    function escClose(e) {
        if (e.key === 'Escape' && document.getElementById('parHost')) requestClose();
    }

    function unmount() {
        var host = document.getElementById('parHost');
        if (host) host.remove();
        document.removeEventListener('keydown', escClose);
        if (ST && ST.anchor) {
            if (ST.anchor.hide) ST.anchor.hide.style.display = '';
            if (ST.anchor.keepTitle) ST.anchor.keepTitle.style.display = '';
        }
    }

    function closeNow() {
        unmount();
        ST = null;
    }

    /* Bring the card into view without ever calling scrollIntoView on an
       animated card (locked hazard) — scroll the PAGE to the card's top. */
    function scrollToCard() {
        var card = document.querySelector('#parHost .par-card');
        if (!card) return;
        /* The prototype scrolls INSIDE a column (.page / .middle-col), not the
           window — find the real scroll container before scrolling. */
        var sc = card.parentElement;
        while (sc && sc !== document.body) {
            var cs = getComputedStyle(sc);
            if (/(auto|scroll)/.test(cs.overflowY) && sc.scrollHeight > sc.clientHeight + 4) break;
            sc = sc.parentElement;
        }
        var cardTop = card.getBoundingClientRect().top;
        if (sc && sc !== document.body) {
            var delta = cardTop - sc.getBoundingClientRect().top - 20;
            sc.scrollTo({ top: sc.scrollTop + delta, behavior: 'smooth' });
        } else {
            window.scrollTo({ top: Math.max(0, cardTop + window.pageYOffset - 120), behavior: 'smooth' });
        }
    }

    /* Canonical unsaved-changes guard (showSystemPopup) */
    function requestClose() {
        if (!ST || !ST.dirty) { closeNow(); return; }
        if (typeof window.showSystemPopup === 'function') {
            window.showSystemPopup({
                title: 'Unsaved Changes',
                discardLabel: 'Keep Editing',
                body: 'You have entered information that is not saved yet. If you close now, this record will not be created.',
                actionLabel: 'Discard',
                onAction: function () { closeNow(); }
            });
        } else { closeNow(); }
    }

    /* ───────────────────────────── RENDER ───────────────────────────────── */
    function render() {
        var body = document.querySelector('#parHost .par-body');
        if (!body) return;
        if (ST.step === 'mode') body.innerHTML = renderModeStep();
        else if (ST.step === 'scope') body.innerHTML = renderScopeStep();
        else body.innerHTML = renderCardStep();
        wire(body);
        sizeArrowButtons(body);
        /* % is Superscript (canonical) — the global pass runs on load only */
        if (typeof window.paWrapPercent === 'function') window.paWrapPercent(body);
    }

    /* Step 1 — Mode */
    function renderModeStep() {
        return ''
            + '<h3 class="par-title" id="parTitle">' + esc(titleFor()) + '</h3>'
            + '<p class="par-sub">Choose Add Option</p>'
            + '<div class="par-options">'
            +   optionRow('quick', 'Quick Add', 'You can add only the most important data.')
            +   optionRow('full', 'Full Setup', 'Add with Guidance and Details.')
            + '</div>'
            + '<div class="par-footer">' + arrowBtn('Continue', 'par-mode-continue', !ST.mode) + '</div>';
    }
    function optionRow(mode, label, desc) {
        var on = ST.mode === mode;
        return '<div class="par-opt-block">'
            + '<div class="ei-radio-item par-opt' + (on ? ' selected' : '') + '" data-mode="' + mode + '">'
            +   '<div class="ei-radio-circle"><div class="ei-radio-dot"></div></div>'
            +   '<div class="ei-radio-label">' + esc(label) + '</div>'
            + '</div>'
            + (on ? '<div class="par-opt-desc">' + esc(desc) + '</div>' : '')
            + '</div>';
    }

    /* Step 2 — Scope resolver */
    function catOptions() {
        if (ST.kind === 'person') return ['Family', 'Network'];
        var t = ST.kind === 'liability' ? S().liabilities : S().assets;
        return Object.keys(t);
    }
    function subOptions() {
        if (ST.kind === 'person') {
            var dir = ST.dir || (ST.category === 'Network' ? 'network' : 'family');
            var groups = dir === 'network' ? S().networkGroups : S().familyGroups;
            return groups.map(function (g) { return g.label; });
        }
        if (!ST.category) return [];
        var t = ST.kind === 'liability' ? S().liabilities : S().assets;
        return t[ST.category] || [];
    }
    /* Whether the resolver must ASK for the category depends on what the ENTRY
       POINT knew (locked at open) — never on what the user has already picked,
       otherwise the row would vanish the moment it is used and the choice could
       not be changed. */
    function needsCategoryRow() {
        return !ST.lockCategory;
    }
    function scopeResolved() {
        return !!ST.sub && (ST.kind === 'person' ? !!(ST.dir || ST.category) : !!ST.category);
    }

    function renderScopeStep() {
        var quick = ST.mode === 'quick';
        var head = quick
            ? '<h3 class="par-title" id="parTitle">Quick Add</h3>'
              + '<p class="par-intro">Add only the basics now - you can return anytime.<br>'
              + 'Even a few details today protect your loved ones from confusion later.</p>'
            : '<h3 class="par-title" id="parTitle">' + esc(titleFor()) + '</h3>'
              + '<p class="par-intro">Add detailed information to create new ' + recordNoun()
              + ' in just a few steps. You can save and return anytime.</p>'
              + '<div class="par-meta">'
              +   '<div class="par-meta-row"><span class="par-meta-icon">' + ICON_CLOCK + '</span><span class="par-meta-text">' + timeEstimate() + '</span></div>'
              +   '<div class="par-meta-row"><span class="par-meta-icon">' + ICON_INFO + '</span><span class="par-meta-text">You can always update this information later</span></div>'
              + '</div>';

        var rows = '';
        if (needsCategoryRow()) {
            /* XD: the two scope pickers carry NO ⓘ — value + chevron only */
            rows += pickerRow({
                key: '__cat',
                value: ST.category,
                label: 'Select Category Type',
                caption: 'Choose Category',
                options: catOptions()
            });
        } else {
            rows += '<div class="par-known">' + esc(ST.kind === 'person'
                ? (ST.dir === 'network' ? 'Network' : 'Family')
                : ST.category) + '</div>';
        }
        rows += pickerRow({
            key: '__sub',
            value: ST.sub,
            label: 'Select Subcategory Type',
            caption: 'Choose Subcategory',
            options: subOptions(),
            disabled: !ST.category && !ST.dir      /* nothing to list yet */
        });

        return head
            + '<div class="par-scope">' + rows + '</div>'
            + '<div class="par-footer">' + arrowBtn('Continue', 'par-scope-continue', !scopeResolved()) + '</div>';
    }

    /* Honest time estimate — computed from the actual field set of the resolved
       leaf, never a copied constant (Violetka 2026-07-30: „прецени наистина
       колко минути отнема“). Per-field seconds are deliberately generous:
       reading the label + the ⓘ, deciding, typing.                            */
    var FIELD_SECONDS = { text: 10, number: 10, select: 10, date: 12, money: 15,
        contact: 20, image: 20, textarea: 25, upload: 20, radio: 5 };
    function timeEstimate() {
        var cards = ST.cards;
        if (!cards) {
            /* Scope step: the leaf is not resolved yet → estimate from what it
               will be, or fall back to the whole card set of this kind. */
            if (ST.sub) cards = (ST.kind === 'person')
                ? S().personCards(ST.dir || 'family', ST.sub)
                : S().assetCards(ST.kind, ST.category, ST.sub);
        }
        if (!cards) return 'A few minutes — the exact fields depend on what you pick below';
        var sec = 0;
        cards.forEach(function (c) {
            c.fields.forEach(function (f) {
                if (f.type === 'section') return;
                if (f.type === 'callout') { sec += 5; return; }   // reading time
                sec += FIELD_SECONDS[f.type] || 10;
            });
            sec += 8;                                            // reading the card blurb
        });
        var low = Math.max(1, Math.round(sec / 60));
        if (sec < 90) return 'This will take about a minute';
        return 'This will take about ' + low + '-' + (low + 1) + ' minutes';
    }

    /* Step 3 — Cards */
    function prepareCards() {
        if (ST.kind === 'person') {
            var dir = ST.dir || (ST.category === 'Network' ? 'network' : 'family');
            ST.dir = dir;
            ST.cards = S().personCards(dir, ST.sub);
        } else {
            ST.cards = S().assetCards(ST.kind, ST.category, ST.sub);
        }
        ST.cardIdx = 0;
        // Pre-seed default values (e.g. Life Status = Living, Currency = EUR)
        ST.cards.forEach(function (c) {
            c.fields.forEach(function (f) {
                if (f.value != null && ST.data[f.key] == null) ST.data[f.key] = f.value;
                if (f.type === 'money' && ST.data.currency == null) ST.data.currency = 'EUR';
            });
        });
    }

    function renderCardStep() {
        var quick = ST.mode === 'quick';
        var card = ST.cards[ST.cardIdx];
        var last = ST.cardIdx === ST.cards.length - 1;

        var head = quick
            ? '<h3 class="par-title" id="parTitle">Quick Add</h3>'
              + '<p class="par-intro">Add only the basics now - you can return anytime.<br>'
              + 'Even a few details today protect your loved ones from confusion later.</p>'
            : '<h3 class="par-title" id="parTitle">' + esc(titleFor()) + '</h3>'
              + '<p class="par-intro">Add detailed information to create new ' + recordNoun()
              + ' in just a few steps. You can save and return anytime.</p>'
              + progressCard();

        var fields = card.fields.map(fieldHtml).join('');

        var footer;
        if (quick) footer = '<div class="par-footer">' + arrowBtn('Save', 'par-save') + '</div>';
        else if (last) footer = '<div class="par-footer par-footer-2">'
            + '<button type="button" class="par-skip">Skip for Later</button>'
            + arrowBtn('Save', 'par-save') + '</div>';
        else footer = '<div class="par-footer par-footer-2">'
            + '<button type="button" class="par-skip">Skip for Later</button>'
            + arrowBtn('Continue', 'par-next') + '</div>';

        return head
            + '<div class="par-cardblock">'
            /* XD: Quick Add shows only the guidance paragraph (the card name is
               implicit — there is only one card). Full Setup names every card. */
            +   (quick ? '' : '<h4 class="par-card-title">' + esc(card.title) + '</h4>')
            +   '<p class="par-card-blurb">' + esc(card.blurb) + '</p>'
            +   fields
            + '</div>'
            + footer;
    }

    function progressCard() {
        var pct = completion();
        return '<div class="par-progress">'
            + '<div class="par-prog-row"><span class="par-prog-label">Your Progress</span>'
            + '<span class="par-prog-value pa-pct">' + pct + '%</span></div>'
            + '<div class="par-prog-track"><div class="par-prog-fill" style="width:' + pct + '%"></div></div>'
            + '<div class="par-prog-complete">Complete</div>'
            + '</div>';
    }
    function completion() {
        var total = 0, filled = 0;
        ST.cards.forEach(function (c) {
            c.fields.forEach(function (f) {
                if (!f.key || f.type === 'section' || f.type === 'callout'
                    || f.type === 'empathy' || !visible(f)) return;
                total++;
                var v = ST.data[f.key];
                if (v != null && String(v).trim() !== '') filled++;
            });
        });
        if (!total) return 5;
        return Math.max(5, Math.round(100 * filled / total));
    }

    /* ───────────────────────────── FIELDS ──────────────────────────────── */
    function info(tip) {
        return tip ? '<span class="ee-input-info" aria-label="Info"><span class="ee-info-tooltip">' + esc(tip) + '</span></span>' : '';
    }

    function pickerRow(o) {
        var val = o.value;
        return '<div class="ee-input-row par-field par-picker' + (o.disabled ? ' is-disabled' : '') + '" data-key="' + o.key + '">'
            + '<div class="ee-input-wrap">'
            +   '<span class="ee-input-value">' + esc(val || o.label) + '</span>'
            +   '<span class="ee-input-chevron"></span>'
            +   info(o.tip)
            +   '<div class="ee-field-dropdown" hidden>'
            +     (o.options || []).map(function (op) {
                      return '<div class="ee-field-dropdown-item" data-val="' + esc(op) + '">' + esc(op) + '</div>';
                  }).join('')
            +   '</div>'
            + '</div>'
            /* caption is already HTML (it may carry the canonical red asterisk).
               No caption → no label element at all (the Y/M/D columns share ONE
               label below the row, per the Essential Info canon). */
            + (o.caption ? '<div class="ee-input-label">' + o.caption + '</div>' : '')
            + '</div>';
    }

    /* Conditional fields — a field with showIf only renders (and only counts
       for progress / validation) while its gate matches. Used by the Deceased →
       Death Information block and by "Cause: Other" → Specify Cause. */
    function visible(f) {
        if (!f.showIf) return true;
        return ST.data[f.showIf.key] === f.showIf.value;
    }

    function fieldHtml(f) {
        if (!visible(f)) return '';
        var v = ST.data[f.key];
        switch (f.type) {
            case 'empathy':
                /* canonical .ee-upload-callout + red heart outline (record.html) */
                return '<div class="ee-upload-callout pa-empathy-callout par-empathy">'
                    + '<div class="ee-upload-callout-header">'
                    +   '<span class="ee-upload-callout-icon-wrap"><svg class="pa-empathy-heart" width="20" height="18" viewBox="0 0 24 22" fill="none" stroke="#FF0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/></svg></span>'
                    +   '<span class="ee-upload-callout-title">' + esc(f.label) + '</span>'
                    + '</div>'
                    + '<div class="ee-upload-callout-body">' + esc(f.text) + '</div>'
                    + '<a href="' + esc(f.ctaHref) + '" class="pa-empathy-cta">' + esc(f.ctaLabel)
                    + '<span class="pa-empathy-cta-arrow">→</span></a>'
                    + '</div>';
        }
        switch (f.type) {
            case 'section':
                return '<div class="par-section-label">' + esc(f.label) + '</div>';
            case 'callout':
                return '<div class="ee-upload-callout par-callout">'
                    + '<div class="ee-upload-callout-title">' + esc(f.label) + '</div>'
                    + '<div class="ee-upload-callout-body">' + esc(f.text) + '</div></div>';
            case 'image':
                return '<div class="par-avatar-row">'
                    + '<div class="par-avatar" data-key="' + f.key + '"' + (v ? ' style="background-image:url(' + esc(v) + ')"' : '') + '>'
                    +   '<span class="par-avatar-inner">'
                    +     '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#000" stroke-width="1" stroke-linecap="round"><line x1="10" y1="4" x2="10" y2="16"/><line x1="4" y1="10" x2="16" y2="10"/></svg>'
                    +   '</span>'
                    + '</div>'
                    + '<span class="par-avatar-caption">' + esc(f.caption) + '</span>'
                    + '</div>';
            case 'radio':
                return '<div class="par-field par-radio-block" data-key="' + f.key + '">'
                    + '<div class="ei-radio-group par-radio-group">'
                    + f.options.map(function (op) {
                          return '<div class="ei-radio-item par-radio' + (v === op ? ' selected' : '') + '" data-val="' + esc(op) + '">'
                              + '<div class="ei-radio-circle"><div class="ei-radio-dot"></div></div>'
                              + '<div class="ei-radio-label">' + esc(op) + '</div></div>';
                      }).join('')
                    + '</div>'
                    + '<div class="ee-input-label">' + esc(f.caption) + '</div>'
                    + '</div>';
            case 'money':
                return '<div class="par-money-row par-field" data-key="' + f.key + '">'
                    + pickerRow({ key: 'currency', value: ST.data.currency || 'EUR', label: 'EUR',
                        caption: 'Currency', options: S().currencies,
                        tip: 'Select the primary currency to avoid confusion during estate settlement.' })
                    + '<div class="ee-input-row par-money-amount">'
                    +   '<div class="ee-input-wrap"><input class="ee-input-value" type="text" inputmode="decimal" '
                    +     'placeholder="0" value="' + esc(v || '') + '" data-field="' + f.key + '">' + info(f.tip) + '</div>'
                    +   '<div class="ee-input-label">' + esc(f.caption) + '</div>'
                    + '</div></div>';
            case 'select':
            case 'contact':
                var opts = f.type === 'contact' ? contactOptions() : f.options;
                return pickerRow({ key: f.key, value: v, label: f.label, caption: caption(f),
                    options: opts, tip: f.tip });
            case 'textarea':
                return '<div class="ee-input-row par-field">'
                    + '<div class="ee-input-wrap par-area-wrap">'
                    +   '<textarea class="ee-input-value par-area" rows="4" placeholder="' + esc(f.label) + '" data-field="' + f.key + '">' + esc(v || '') + '</textarea>'
                    +   info(f.tip)
                    + '</div>'
                    + '<div class="ee-input-label">' + caption(f) + '</div>'
                    + '</div>';
            case 'upload':
                return '<div class="par-upload" data-key="' + f.key + '">'
                    + '<span class="par-upload-plus">+</span>'
                    + '<span class="par-upload-text">' + esc(f.caption) + '</span></div>';
            case 'date':
                /* Canonical DOB row (Essential Info): three triggers with the
                   placeholders Year · Month · Day and ONE label BELOW the whole
                   row — "* Date of Birth" / "* Date of Death". No per-column
                   labels, no label above, never a native date input. */
                var p = String(v || '').split('-');
                return '<div class="par-dob-row par-field">'
                    +   pickerRow({ key: f.key + '__y', value: p[0] || null, label: 'Year', options: yearOptions() })
                    +   pickerRow({ key: f.key + '__m', value: p[1] ? MONTHS[parseInt(p[1], 10) - 1] : null,
                            label: 'Month', options: MONTHS })
                    +   pickerRow({ key: f.key + '__d', value: p[2] ? String(parseInt(p[2], 10)) : null,
                            label: 'Day', options: dayOptions() })
                    + '</div>'
                    + '<div class="ee-input-label par-dob-label">' + caption(f) + '</div>';
            default: /* text | number */
                return '<div class="ee-input-row par-field">'
                    + '<div class="ee-input-wrap"><input class="ee-input-value" type="text"'
                    + (f.type === 'number' ? ' inputmode="decimal"' : '')
                    + ' placeholder="' + esc(f.placeholder || f.label) + '" value="' + esc(v || '') + '" data-field="' + f.key + '">'
                    + info(f.tip) + '</div>'
                    + '<div class="ee-input-label">' + caption(f) + '</div>'
                    + '</div>';
        }
    }
    /* Canonical label: red required asterisk BEFORE the text
       (`<span class="ee-input-required">*</span>Label`), never a plain " *". */
    function caption(f) {
        return (f.required ? '<span class="ee-input-required">*</span>' : '')
            + esc(f.caption || f.label);
    }
    var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    function yearOptions() {
        var y = new Date().getFullYear(), out = [];
        for (var i = y; i >= 1900; i--) out.push(String(i));
        return out;
    }
    function dayOptions() {
        var out = [];
        for (var i = 1; i <= 31; i++) out.push(String(i));
        return out;
    }
    /* Y/M/D parts → ISO date on ST.data[baseKey], only once all three are picked */
    function composeDate(baseKey) {
        var y = ST.data[baseKey + '__y'], m = ST.data[baseKey + '__m'], d = ST.data[baseKey + '__d'];
        if (!y || !m || !d) { delete ST.data[baseKey]; return; }
        var mi = MONTHS.indexOf(m) + 1;
        ST.data[baseKey] = y + '-' + (mi < 10 ? '0' + mi : mi) + '-' + (+d < 10 ? '0' + d : d);
    }
    function contactOptions() {
        var out = ['Create New Contact'];
        (window.peopleStore || []).forEach(function (p) {
            if (p && (p.name || p.firstName)) out.push(p.name || (p.firstName + ' ' + (p.familyName || '')).trim());
        });
        return out;
    }

    function arrowBtn(label, cls, disabled) {
        return '<div class="ei-save-btn-wrap ' + cls + (disabled ? ' par-disabled' : '') + '"'
            + ' ontouchstart="this.classList.add(\'touching\')"'
            + ' ontouchend="var e=this;setTimeout(function(){e.classList.remove(\'touching\')},300)">'
            + '<span class="ei-save-btn-label">' + esc(label) + '</span><span class="ei-save-btn-dash"></span>'
            + '<span class="ei-save-btn-circle">' + ARROW_SVG + '</span></div>';
    }
    /* Canonical auto-measure (components.html §8.1): for label width W →
       wrap = W + 90, dash at W + 10, circle at W + 30, hover pill −30 / +30.
       The base CSS hardcodes those offsets for the word "Save"; longer labels
       ("Continue") need them recomputed or the label runs under the circle. */
    function sizeArrowButtons(root) {
        root.querySelectorAll('.ei-save-btn-wrap').forEach(function (w) {
            var lab = w.querySelector('.ei-save-btn-label');
            if (!lab) return;
            var lw = Math.ceil(lab.getBoundingClientRect().width);
            w.style.setProperty('--par-btnw', (lw + 90) + 'px');
            w.style.setProperty('--par-dashl', (lw + 10) + 'px');
            w.style.setProperty('--par-circlel', (lw + 30) + 'px');
        });
    }

    /* ───────────────────────────── WIRING ──────────────────────────────── */
    function wire(body) {
        /* mode radios */
        body.querySelectorAll('.par-opt').forEach(function (el) {
            el.addEventListener('click', function () { ST.mode = el.dataset.mode; render(); });
        });
        /* pickers */
        body.querySelectorAll('.par-picker').forEach(function (row) {
            if (row.classList.contains('is-disabled')) return;
            var wrap = row.querySelector('.ee-input-wrap');
            var dd = row.querySelector('.ee-field-dropdown');
            wrap.addEventListener('click', function (e) {
                if (e.target.closest('.ee-input-info')) return;
                var open = !dd.hidden;
                closeAllDropdowns(body);
                dd.hidden = open;
                wrap.classList.toggle('open', !open);
            });
            dd.querySelectorAll('.ee-field-dropdown-item').forEach(function (it) {
                it.addEventListener('click', function (e) {
                    e.stopPropagation();
                    pick(row.dataset.key, it.dataset.val);
                });
            });
        });
        /* inputs */
        body.querySelectorAll('[data-field]').forEach(function (inp) {
            inp.addEventListener('input', function () {
                ST.data[inp.dataset.field] = inp.value;
                ST.dirty = true;
                inp.closest('.ee-input-wrap').classList.remove('is-error');
                syncProgress();
            });
        });
        /* life-status radios */
        body.querySelectorAll('.par-radio').forEach(function (el) {
            el.addEventListener('click', function () {
                var block = el.closest('.par-radio-block');
                ST.data[block.dataset.key] = el.dataset.val;
                ST.dirty = true;
                block.querySelectorAll('.par-radio').forEach(function (x) { x.classList.remove('selected'); });
                el.classList.add('selected');
                /* Life Status gates the whole Death Information block → re-render */
                if (ST.cards[ST.cardIdx].fields.some(function (f) {
                        return f.showIf && f.showIf.key === block.dataset.key; })) {
                    render();
                } else {
                    syncProgress();
                }
            });
        });
        /* avatar — file picker */
        var av = body.querySelector('.par-avatar');
        if (av) av.addEventListener('click', function () { pickImage(av); });
        /* buttons */
        var b;
        if ((b = body.querySelector('.par-mode-continue'))) b.addEventListener('click', function () {
            if (!ST.mode) return;
            if (scopeResolved()) {
                if (delegateFamilyCreate()) return;
                prepareCards(); ST.step = 'cards';
            } else ST.step = 'scope';
            render();
        });
        if ((b = body.querySelector('.par-scope-continue'))) b.addEventListener('click', function () {
            if (!scopeResolved()) return;
            if (delegateFamilyCreate()) return;
            prepareCards(); ST.step = 'cards'; render();
        });
        if ((b = body.querySelector('.par-next'))) b.addEventListener('click', function () {
            if (!validateCard()) return;
            ST.cardIdx++; render();
            scrollToCard();
        });
        if ((b = body.querySelector('.par-skip'))) b.addEventListener('click', function () {
            if (ST.cardIdx === ST.cards.length - 1) { save(); return; }
            ST.cardIdx++; render();
            scrollToCard();
        });
        if ((b = body.querySelector('.par-save'))) b.addEventListener('click', function () {
            if (!validateCard()) return;
            save();
        });
    }
    function closeAllDropdowns(root) {
        root.querySelectorAll('.ee-field-dropdown').forEach(function (d) { d.hidden = true; });
        root.querySelectorAll('.ee-input-wrap.open').forEach(function (w) { w.classList.remove('open'); });
    }
    function pick(key, val) {
        ST.dirty = true;
        if (key === '__cat') {
            if (ST.kind === 'person') { ST.dir = val === 'Network' ? 'network' : 'family'; ST.category = val; }
            else ST.category = val;
            ST.sub = null;
        } else if (key === '__sub') {
            ST.sub = val;
        } else {
            ST.data[key] = val;
            var m = key.match(/^(.+)__[ymd]$/);
            if (m) composeDate(m[1]);
        }
        render();
    }
    function syncProgress() {
        var p = document.querySelector('#parHost .par-progress');
        if (!p) return;
        var pct = completion();
        p.querySelector('.par-prog-value').innerHTML = pct + '<sup>%</sup>';
        p.querySelector('.par-prog-fill').style.width = pct + '%';
    }
    function pickImage(av) {
        var inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*';
        inp.addEventListener('change', function () {
            var f = inp.files && inp.files[0];
            if (!f) return;
            var fr = new FileReader();
            fr.onload = function () {
                ST.data[av.dataset.key] = fr.result;
                ST.dirty = true;
                av.style.backgroundImage = 'url(' + fr.result + ')';
                av.classList.add('has-photo');
            };
            fr.readAsDataURL(f);
        });
        inp.click();
    }

    function validateCard() {
        var card = ST.cards[ST.cardIdx], ok = true, body = document.querySelector('#parHost .par-body');
        card.fields.forEach(function (f) {
            if (!f.required || !visible(f)) return;
            var v = ST.data[f.key];
            if (v != null && String(v).trim() !== '') return;
            ok = false;
            /* A date field is three sub-pickers (key__y / __m / __d) — flag the
               columns that are still empty, otherwise Save would just refuse
               with nothing marked. */
            if (f.type === 'date') {
                ['__y', '__m', '__d'].forEach(function (sfx) {
                    if (ST.data[f.key + sfx]) return;
                    var col = body.querySelector('[data-key="' + f.key + sfx + '"] .ee-input-wrap');
                    if (col) col.classList.add('is-error');
                });
                return;
            }
            var row = body.querySelector('[data-key="' + f.key + '"]')
                || body.querySelector('[data-field="' + f.key + '"]');
            var wrap = row && (row.classList.contains('ee-input-wrap') ? row : row.closest('.ee-input-row') || row);
            var w = wrap && wrap.querySelector ? (wrap.querySelector('.ee-input-wrap') || wrap) : null;
            if (w && w.classList) w.classList.add('is-error');
        });
        return ok;
    }

    /* ───────────────────────────── SAVE ────────────────────────────────── */
    function save() {
        if (ST.kind === 'person') savePerson(); else saveAsset();
    }

    /* ---- Assets & Liabilities ---- */
    function readCreated() {
        try { return JSON.parse(localStorage.getItem(CREATED_KEY) || '[]'); } catch (e) { return []; }
    }
    function writeCreated(list) {
        try { localStorage.setItem(CREATED_KEY, JSON.stringify(list)); } catch (e) {}
    }
    function fmtMoney(amount, cur) {
        var sym = { EUR: '€', USD: '$', GBP: '£', BGN: 'лв' }[cur] || '';
        var n = String(amount == null ? '' : amount).replace(/[^\d.,-]/g, '');
        if (!n) return sym ? sym + '0' : '0';
        var num = parseFloat(n.replace(/,/g, ''));
        if (isNaN(num)) return sym + n;
        return (sym || (cur + ' ')) + num.toLocaleString('en-US');
    }
    function saveAsset() {
        var rec = {
            id: 'rec-new-' + Date.now().toString(36),
            kind: ST.kind,
            category: ST.category,
            subcategory: ST.sub,
            name: ST.data.name || ST.sub,
            currency: ST.data.currency || 'EUR',
            value: ST.data.value || '',
            photo: ST.data.photo || '',
            data: ST.data,
            created: Date.now()
        };
        var list = readCreated();
        list.push(rec);
        writeCreated(list);
        closeNow();
        insertAssetTile(rec, true);
    }

    function assetTileHtml(rec) {
        var color = S().categoryColor(rec.category);
        var href = 'record-asset.html?id=' + encodeURIComponent(rec.id);
        return '<div class="aa-tile par-new-tile" data-asset-id="' + esc(rec.id) + '" data-color="' + color + '"'
            + ' onclick="if(!event.target.closest(\'.aa-tile-menu\')&&!event.target.closest(\'.aa-tile-options\')){window.location.href=\'' + href + '\'}">'
            + '<div class="aa-tile-top"><span class="aa-tile-status"><span class="aa-tile-dot"></span>Active</span>'
            + '<button class="aa-tile-menu" type="button" aria-label="Options"><svg viewBox="0 0 13 3" fill="currentColor"><circle cx="1.5" cy="1.5" r="1.5"/><circle cx="6.5" cy="1.5" r="1.5"/><circle cx="11.5" cy="1.5" r="1.5"/></svg></button></div>'
            + '<div class="aa-tile-body"><div class="aa-tile-avatar"'
            + (rec.photo ? ' style="background-image:url(' + esc(rec.photo) + ');background-size:cover;background-position:center"' : '') + '></div>'
            + '<div class="aa-tile-info"><h3 class="aa-tile-name">' + esc(rec.name) + '</h3>'
            + '<p class="aa-tile-sub">' + esc(rec.subcategory) + '</p></div></div>'
            + '<div class="aa-tile-footer"><span class="aa-tile-vlabel">Value/Balance:</span>'
            + '<span class="aa-tile-vamount">' + esc(fmtMoney(rec.value, rec.currency)) + '</span></div>'
            + '</div>';
    }

    function byText(nodes, text) {
        for (var i = 0; i < nodes.length; i++) {
            if (nodes[i].textContent.trim() === text) return nodes[i];
        }
        return null;
    }

    /* Insert the new tile into BOTH views of the correct pane. Creates the
       subcategory block (list view) or the group (All Active) when missing. */
    function insertAssetTile(rec, highlight) {
        var pane = document.querySelector('.aa-pane[data-aa-pane="' + (rec.kind === 'liability' ? 'liabilities' : 'assets') + '"]');
        if (!pane) return;
        var first = null;

        /* 1. LIST VIEW — .aa-sec (category) → .aa-sec-subcat (subcategory) */
        var secHead = byText(pane.querySelectorAll('.aa-sec-title'), rec.category);
        var sec = secHead && secHead.closest('.aa-sec');
        if (sec) {
            var subList = sec.querySelector('.aa-sec-subcat-list');
            var subHead = subList && byText(subList.querySelectorAll('.aa-sec-subcat-title'), rec.subcategory);
            var grid = subHead && subHead.closest('.aa-sec-subcat').querySelector('.aa-sec-subcat-grid');
            if (!grid && subList) {
                var block = document.createElement('div');
                block.className = 'aa-sec-subcat is-open';
                block.innerHTML = '<div class="aa-sec-subcat-head" onclick="paAaToggleSubcat(this)">'
                    + '<span class="aa-sec-subcat-dot"></span>'
                    + '<span class="aa-sec-subcat-title">' + esc(rec.subcategory) + '</span>'
                    + '<span class="aa-sec-subcat-chev"></span></div>'
                    + '<div class="aa-sec-subcat-body"><div class="aa-sec-subcat-grid"></div></div>';
                subList.appendChild(block);
                grid = block.querySelector('.aa-sec-subcat-grid');
            }
            if (grid) {
                grid.insertAdjacentHTML('afterbegin', assetTileHtml(rec));
                first = grid.firstElementChild;
            }
        }

        /* 2. ALL ACTIVE — .aa-grid-group (category) → .aa-grid */
        var gTitle = byText(pane.querySelectorAll('.aa-grid-group-title'), rec.category);
        var gGrid = gTitle && gTitle.parentElement.querySelector('.aa-grid');
        if (gGrid) {
            gGrid.insertAdjacentHTML('afterbegin', assetTileHtml(rec));
            if (!first) first = gGrid.firstElementChild;
        }

        if (typeof window.paAaTileMenuInit === 'function') window.paAaTileMenuInit();
        if (window.paAssetsState && typeof window.paAssetsState.hydrateAllTiles === 'function') {
            window.paAssetsState.hydrateAllTiles();
        }
        if (highlight && first) {
            first.classList.add('par-just-added');
            first.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(function () { first.classList.remove('par-just-added'); }, 2400);
        }
    }

    /* Re-render everything created in earlier sessions (assets.html only) */
    function renderCreatedAssets() {
        if (!document.querySelector('.aa-pane')) return;
        readCreated().forEach(function (rec) {
            if (document.querySelector('[data-asset-id="' + rec.id + '"]')) return;
            insertAssetTile(rec, false);
        });
    }

    /* ---- Person (Family / Network, pets included) ---- */
    function savePerson() {
        var d = ST.data;
        var group = S().familyGroup(ST.sub);
        var isPet = ST.dir === 'family' && ST.sub === 'Pets';
        var first = (d.firstName || '').trim();
        var fam = (d.familyName || '').trim();
        var id = 'p' + Date.now().toString(36);
        var person = {
            id: id,
            firstName: first,
            familyName: fam,
            name: (first + ' ' + fam).trim(),
            photo: d.photo || '',
            dob: d.dob || '',
            alive: d.lifeStatus !== 'Deceased',
            lifeStatus: d.lifeStatus || 'Living',
            role: d.roleLayer2 || ST.sub,
            roleLayer1: ST.dir === 'network' ? ST.sub : (group ? group.label : ST.sub),
            roleLayer2: d.roleLayer2 || '',
            categories: [ST.dir],
            relationships: [],
            emails: d.email ? [{ value: d.email, primary: true, label: 'Personal' }] : [],
            phones: d.phone ? [{ value: d.phone, primary: true, label: 'Mobile' }] : [],
            socials: d.social ? [{ value: d.social }] : [],
            notes: d.notes || '',
            isPet: isPet,
            _createdInPrototype: true
        };
        /* Deceased → the canonical death fields (peopleStore reads p.dod) */
        if (d.lifeStatus === 'Deceased') {
            person.dod = d.dod || '';
            person.deathPlace = d.deathPlace || '';
            person.deathCause = d.deathCause === 'Other' ? (d.deathCauseOther || 'Other') : (d.deathCause || '');
            person.burial = d.burial || '';
            person.deathNotes = d.deathNotes || '';
        }
        if (isPet) {
            person.species = d.roleLayer2 || '';
            person.breed = d.breed || '';
            person.microchip = d.microchip || '';
            person.vet = d.vet || '';
            person.vetPhone = d.vetPhone || '';
            person.guardian = d.guardian || '';
        }
        if (ST.dir === 'network') person.networkSubcategory = ST.sub;

        window.peopleStore = window.peopleStore || [];
        window.peopleStore.push(person);

        /* Family → write the bidirectional edge to the Plan Owner */
        if (ST.dir === 'family' && group && typeof window.paWriteBidirectionalEdge === 'function') {
            var ownerId = (typeof window.paGetCurrentOwnerId === 'function' && window.paGetCurrentOwnerId()) || 'sj';
            window.paWriteBidirectionalEdge(ownerId, id, group.edge, {});
        }
        if (typeof window.paAutoSave === 'function') window.paAutoSave();

        var dir = ST.dir;            // capture BEFORE closeNow() nulls the state
        closeNow();

        if (dir === 'family' && typeof window.renderFamilyDirectory === 'function') window.renderFamilyDirectory();
        if (dir === 'network' && typeof window.renderNetworkDirectory === 'function') window.renderNetworkDirectory();
        if (dir === 'family' && typeof window.fixFRClickHandlersOnProfile === 'function') window.fixFRClickHandlersOnProfile();
        if (typeof window.renderFamilyTree === 'function') { try { window.renderFamilyTree(); } catch (e) {} }

        /* Deceased → offer Post-Loss Support ONLY for a recent loss, and only
           AFTER the record is saved (Violetka 2026-07-30: „може да е за стар
           роднина който е починал отдавна… като запази да излиза съобщение“).
           Nothing is moved to another directory — "In Memoriam" is a STATE of the
           record, not a place; it stays in the family group it was created in. */
        if (d.lifeStatus === 'Deceased' && dir === 'family'
            && typeof window.paShowInMemoryPopup === 'function') {
            /* ONE definition of this message — _shared.js. It shows only for a
               recent loss and carries the Post-Loss navigation. */
            window.paShowInMemoryPopup(person.name, d.dod, person.id);
        }

        /* Highlight the new card in the directory */
        setTimeout(function () {
            var card = document.querySelector('[data-person-id="' + id + '"], [data-pid="' + id + '"]');
            if (card) {
                card.classList.add('par-just-added');
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(function () { card.classList.remove('par-just-added'); }, 2400);
            }
        }, 120);
    }

    /* ─────────────────────── PUBLIC ENTRY POINTS ───────────────────────── */
    /* Public entry points accept (category, subcategory) and/or the trigger
       element in any position — call sites pass `this` so the card can open
       exactly where the user clicked. */
    function args(a) {
        var o = { trigger: null, category: null, subcategory: null }, strs = [];
        [].slice.call(a).forEach(function (x) {
            if (x && x.nodeType === 1) o.trigger = x;
            else if (typeof x === 'string' && x) strs.push(x);
        });
        o.category = strs[0] || null;
        o.subcategory = strs[1] || null;
        return o;
    }
    window.paAddRecord = openAddRecord;
    window.openAddAssetForm = function () {
        var o = args(arguments); o.kind = 'asset'; openAddRecord(o);
    };
    window.openAddLiabilityForm = function () {
        var o = args(arguments); o.kind = 'liability'; openAddRecord(o);
    };
    window.openAddFamilyForm = function () {
        var o = args(arguments); o.kind = 'person'; o.dir = 'family'; openAddRecord(o);
    };
    window.openAddNetworkForm = function () {
        var o = args(arguments); o.kind = 'person'; o.dir = 'network'; openAddRecord(o);
    };
    window.openAddPersonForm = function () { openAddRecord({ kind: 'person' }); };
    window.paRenderCreatedAssets = renderCreatedAssets;

    /* Take over the legacy family "+ Add Family Member" button (bespoke
       .fm-addmodal chrome is superseded — see spec §7). Clone-replace to drop
       its old listeners, then wire to this canonical flow. */
    function takeOverLegacyButtons() {
        var old = document.getElementById('fmAddBtn');
        if (old && !old.dataset.parWired) {
            var clone = old.cloneNode(true);
            clone.dataset.parWired = '1';
            old.parentNode.replaceChild(clone, old);
            clone.addEventListener('click', function () { window.openAddFamilyForm(); });
        }
        var legacyModal = document.getElementById('fmAddModal');
        if (legacyModal) legacyModal.hidden = true;
        /* network.html "Add Contact" dropdown item */
        document.querySelectorAll('.pd-tabs-dd-item').forEach(function (it) {
            var lab = it.querySelector('.pd-tabs-dd-label');
            if (!lab || it.dataset.parWired) return;
            var t = lab.textContent.trim();
            if (t === 'Add Contact') {
                it.dataset.parWired = '1';
                it.addEventListener('click', function () { window.openAddNetworkForm(); });
            }
        });
    }

    /* showSystemPopup() needs the canonical #unsavedOverlay markup to exist in
       the page. assets.html / profile.html / record*.html ship it; family.html
       and network.html do NOT — so the unsaved-changes guard and the In-Memory
       message silently did nothing there. Inject the canonical markup verbatim
       (from profile.html) when missing; the handlers are already global. */
    function ensureSystemPopupHost() {
        if (document.getElementById('unsavedOverlay')) return;
        var d = document.createElement('div');
        d.className = 'unsaved-overlay';
        d.id = 'unsavedOverlay';
        d.innerHTML =
            '<div class="unsaved-popup" role="dialog" aria-labelledby="unsavedTitle">'
          +   '<button class="unsaved-popup-close" onclick="closeUnsavedPopup()" aria-label="Close"></button>'
          +   '<div class="unsaved-popup-inner">'
          +     '<div class="unsaved-popup-header">'
          +       '<div class="unsaved-attention-icon" aria-hidden="true"></div>'
          +       '<div class="unsaved-popup-title" id="unsavedTitle">Unsaved Changes</div>'
          +     '</div>'
          +     '<div class="unsaved-popup-body"></div>'
          +     '<div class="unsaved-popup-actions">'
          +       '<button class="unsaved-dont-save" onclick="discardAndExit()">Don\'t Save</button>'
          +       '<div class="unsaved-save-btn" onclick="saveAndExit()"'
          +            ' ontouchstart="this.classList.add(\'touching\')"'
          +            ' ontouchend="var e=this;setTimeout(function(){e.classList.remove(\'touching\')},300)">'
          +         '<span class="unsaved-save-label">Save</span>'
          +         '<span class="unsaved-save-dash"></span>'
          +         '<span class="unsaved-save-circle">'
          +           '<img class="unsaved-save-arrow" src="img/arrow-right.svg" alt="" width="9" height="16">'
          +         '</span>'
          +       '</div>'
          +     '</div>'
          +   '</div>'
          + '</div>';
        document.body.appendChild(d);
    }

    function boot() {
        ensureSystemPopupHost();
        renderCreatedAssets();
        takeOverLegacyButtons();
        setTimeout(takeOverLegacyButtons, 400);
        setTimeout(renderCreatedAssets, 400);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
