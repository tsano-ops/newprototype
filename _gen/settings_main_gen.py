# -*- coding: utf-8 -*-
# Settings middle-column generator (v5) — run from PlanAfter-Prototype root:
#   python3 _gen/settings_main_gen.py
# Regenerates the <main id="page-settings"> block in settings.html.
# Canonical elements only. Design language: entry rows + ee-pad values.
import re

def ico(paths, size=20, vb="0 0 24 24"):
    if isinstance(paths, str): paths=[paths]
    p=''.join('<path d="%s"/>' % d for d in paths)
    return '<svg width="%d" height="%d" viewBox="%s" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">%s</svg>' % (size, size, vb, p)

P = {
 'user': "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z",
 'mail': "M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75",
 'check': "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
 'key': "M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z",
 'receipt': "M9 14.25l6-6m4.5-3.493V21.75l-3.75-1.5-3.75 1.5-3.75-1.5-3.75 1.5V4.757c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185ZM9.75 9h.008v.008H9.75V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 4.5h.008v.008h-.008V13.5Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z",
 'lock': "M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z",
 'shield': "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z",
 'devices': "M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25",
 'recover': "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99",
 'bell': "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0",
 'heart': "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
 'users': "M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z",
 'card': "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z",
 'money': "M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z",
 'gift': "M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z",
 'doc': "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z",
 'globe': "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m-18.432 0A8.959 8.959 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418",
 'ai': "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
 'eye': ["M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z","M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
 'help': "M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z",
 'scale': "M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z",
 'logout': "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9",
 'clock': "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
 'chart': "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z",
 'takeover': "M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5",
 'bellalert': "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5",
 'megaphone': "M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73",
 'link': "M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244",
 'a11y': "M12 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12 8.25v13.5M8.25 21h7.5M4.5 9.75l7.5-1.5 7.5 1.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
}

UNVER_BADGE='<svg viewBox="0 0 21.5 21.5" width="20" height="20" fill="none" stroke="#FF0000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-4px;"><path d="M12.167,12.167l.046-.022a.833.833,0,0,1,1.181.947l-.787,3.151a.833.833,0,0,0,1.181.948l.046-.023M23,13A10,10,0,1,1,13,3,10,10,0,0,1,23,13ZM13,8.833h.009v.009H13Z" transform="translate(-2.25 -2.25)"/></svg>'

TRASH_SVG='<svg viewBox="0 0 19.722 21.5" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:18px;height:20px;"><path d="M15.739,9.173,15.362,18.4m-5.223,0L9.761,9.173M20.635,5.881c.373.053.744.11,1.115.17m-1.115-.169L19.47,20.119a2.4,2.4,0,0,1-2.448,2.13H8.478a2.4,2.4,0,0,1-2.448-2.13L4.865,5.881m15.77,0q-1.889-.268-3.794-.407M3.75,6.05c.371-.061.742-.117,1.115-.169m0,0q1.889-.268,3.794-.407m8.182,0V4.534a2.3,2.3,0,0,0-2.28-2.257q-1.81-.054-3.622,0a2.3,2.3,0,0,0-2.28,2.257v.939m8.182,0a56.462,56.462,0,0,0-8.182,0" transform="translate(-2.889 -1.499)" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg>'

GREEN='#61C553'; ORANGE='#FF9500'; RED='#FF2C55'; SPONSORED='#007AFF'  # plan-strip sponsored blue

def chev():
    return '<svg class="accordion-chevron" width="8" height="4" viewBox="0 0 8 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0.5 0.5L4 3.5L7.5 0.5"/></svg>'

def card(cid, t, sub, inner):
    return ('<div class="accordion-section" id="%s"><div class="accordion-header" onclick="toggleAccordion(this)"><div><div class="accordion-title">%s</div><div class="accordion-subtitle">%s</div></div>%s</div>\n'
            '<div class="accordion-body"><div class="accordion-inner">\n%s\n</div></div></div>') % (cid, t, sub, chev(), inner)

def col(txt, c): return '<span style="color:%s;">%s</span>' % (c, txt)
def dot(c): return '<span style="display:inline-block;width:8px;height:8px;border-radius:50%%;background:%s;margin-right:6px;flex-shrink:0;"></span>' % c

def entry(icon, title, sub, body, onclick=None, subid=None, rowid=None, show=None):
    click = onclick or 'setEntryToggle(this)'
    sid = ' id="%s"' % subid if subid else ''
    rid = ' id="%s"' % rowid if rowid else ''
    shw = ' data-show-states="%s"' % show if show else ''
    row = ('<div class="entry-row"%s%s onclick="%s">'
           '<div class="entry-icon">%s</div>'
           '<div class="entry-info">'
           '<div class="entry-title">%s</div>'
           '<div class="entry-sub"%s>%s</div>'
           '</div></div>') % (rid, shw, click, ico(P[icon]), title, sid, sub)
    if onclick: return row
    return row + '\n<div class="entry-expand-body">%s</div>' % body

def states(d, default='sponsored'):
    """Pre-generated state variants — JS toggles hidden by data-state."""
    out=[]
    for k, html in d.items():
        hid = '' if k == default else ' hidden'
        out.append('<span class="set-state" data-state="%s"%s>%s</span>' % (k, hid, html))
    return ''.join(out)

def statediv(d, default='sponsored'):
    out=[]
    for k, html in d.items():
        hid = '' if k == default else ' hidden'
        out.append('<div class="set-state" data-state="%s"%s>%s</div>' % (k, hid, html))
    return ''.join(out)

# ── ee-pad value (Contact Info visual language): key value in a bordered pad, label below ──
def band(cls, name, sub):
    """Plan band — edge-to-edge sharp rectangle (XD Order Summary rule, Violetka 2026-07-04)."""
    return ('<div class="setpp-band %s set-planband"><div class="setpp-band-name" style="font-size:18px;line-height:22px;">%s</div><div class="setpp-band-tag">%s</div></div>') % (cls, name, sub)

def pad(value_html, label, vid=None):
    v = ' id="%s"' % vid if vid else ''
    return ('<div class="ee-pad"><span class="ee-pad-val"%s>%s</span></div>'
            '<div class="data-label ee-pad-below-lbl" style="padding-left:20px;">%s</div>') % (v, value_html, label)

def fieldrow(*fields):
    inner=''.join('<div><div class="data-value">%s</div><div class="data-label">%s</div></div>' % (v,l) for v,l in fields)
    return '<div class="ee-field set-factrow">%s</div>' % inner

def note(text, top=0):
    # top param retained for call-site compat; the scale fixes note air at 10.
    return '<div class="ee-field set-note"><div class="ap-section-desc" style="margin:0;">%s</div></div>' % text

def btn(label, click):
    return '<button class="ap-manage-roles-btn" type="button" onclick="%s">%s</button>' % (click, label)
def btnwrap(*btns): return '<div class="ee-field set-btnwrap">%s</div>' % ''.join(btns)

def toggle(label, checked, key):
    return '<label class="ap-toggle-row" style="padding:13px 20px;background:none;border-bottom:1px solid rgba(0,0,0,0.06);"><span class="ap-toggle-label">%s</span><input type="checkbox"%s data-set="%s"><span class="ap-toggle-switch"></span></label>' % (label, ' checked' if checked else '', key)

def toggle2(label, sub, checked, key):
    # Two-line toggle (Violetka 2026-07-07 "това не е ок"): sentence-long toggle
    # labels wrap and break row symmetry — the canon is title + quiet sub.
    return ('<label class="ap-toggle-row set-listrow" style="background:none;">'
            '<span class="set-listrow-main"><span class="set-listrow-title" style="display:block;">%s</span>'
            '<span class="set-listrow-sub" style="display:block;">%s</span></span>'
            '<input type="checkbox"%s data-set="%s"><span class="ap-toggle-switch"></span></label>') % (label, sub, ' checked' if checked else '', key)

# ── Canonical list row (Violetka 2026-07-07, "бъди наистина експерт"):
# ONE list-row language — the entry-row two-line canon: title 600 16/20
# (= .entry-title) + sub 400 12/15 @0.5 below (= .entry-type/.data-label),
# min-height 60 + single-line ellipsis both lines (band symmetry → mobile-proof).
# Legacy call sites wrote '<b>Title</b> — desc' in one line; the helper splits
# that into title/sub so every row speaks the canon without call-site churn.
def listrow(left, right, sub='', static=False):
    if not sub:
        m = re.match(r'^<b style="font-weight:600;">(.*?)</b>\s*\u2014\s*(.*)$', left) \
            or re.match(r'^([^<>]*?)\s+\u2014\s+(.*)$', left)
        if m:
            left, sub = m.group(1), m.group(2)
    subhtml = '<div class="set-listrow-sub">%s</div>' % sub if sub else ''
    return ('<div class="set-listrow%s"><div class="set-listrow-main">'
            '<div class="set-listrow-title">%s</div>%s</div>'
            '<div class="set-listrow-right">%s</div></div>') % (' is-static' if static else '', left, subhtml, right)

def viewrow(value, label, action_html):
    """Read-mode field row (Violetka 2026-07-06): value 600 16/24 + label 12/15 below,
    action word at the right — active, aligned with the value line."""
    return ('<div class="ee-field set-viewrow" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:0 20px;margin-top:20px;">'
            '<div style="min-width:0;"><div class="data-value">%s</div><div class="data-label">%s</div></div>'
            '<div style="flex-shrink:0;padding-top:2px;">%s</div></div>') % (value, label, action_html)

def rows(*items):
    return '<div style="margin:0 0 20px;">%s</div>' % ''.join(items)

def action(label, click, red=False):
    if red:
        return '<a class="ap-cat-action" style="white-space:nowrap;" href="#" onclick="event.preventDefault();event.stopPropagation();%s">%s</a>' % (click, label)
    return '<a class="ci-inline-action" style="white-space:nowrap;" href="#" onclick="event.preventDefault();event.stopPropagation();%s">%s</a>' % (click, label)

def grey(txt): return '<span class="set-grey">%s</span>' % txt

def ddcheck():
    return '<div class="dd-row-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M20 6L9 17l-5-5"/></svg></div>'

def picker(pid, value, label, options, width=200):
    """Canonical FIELD dropdown (Violetka 2026-07-04: "трябва да е dropdown, не options меню"):
    .ee-input-wrap + data-options → eeOpenFieldDropdown renders the panel BELOW the field,
    options left-aligned, selection updates .ee-input-value + fires ee-input-change."""
    import json
    opts = json.dumps(options, ensure_ascii=False).replace("'", "&#39;")
    return ('<div class="ee-input-row" style="width:100%%;"><div class="ee-input-wrap" data-options=\'%s\' data-pick="%s" style="cursor:pointer;width:100%%;min-width:%dpx;">'
            '<span class="ee-input-value" id="%s">%s</span>'
            '<span class="ee-input-chevron"></span>'
            '</div><div class="data-label" style="margin-top:0;padding:0 20px;">%s</div></div>') % (opts, pid, width, pid, value, label)

def pickrow(*pickers):
    return '<div class="ee-field set-pickrow">%s</div>' % ''.join(pickers)

def mitem(text, icon_html, onclick):
    return '<div class="entry-menu-item" onclick="event.stopPropagation();%s"><span class="entry-menu-item-text">%s</span><div class="entry-menu-item-circle">%s</div></div>' % (onclick, text, icon_html)

def img_icon(src, w=18, h=18):
    return '<img src="%s" alt="" style="width:%dpx;height:%dpx;object-fit:contain;">' % (src, w, h)

def person(photo, name, detail_html, menu_items, extra_attr=''):
    menu = ('<div class="entry-menu" onclick="event.stopPropagation()" style="margin-left:auto;">'
            '<div class="entry-menu-dots" onclick="toggleEntryMenu(this)"><span></span><span></span><span></span></div>'
            '<div class="entry-menu-dropdown">%s</div></div>') % ''.join(menu_items)
    return ('<div class="family-member-row" style="padding:10px 70px 10px 20px;"%s>'
            '<span class="family-avatar-halo"><img class="family-avatar" src="%s" alt=""></span>'
            '<div class="family-info"><div class="family-name">%s</div><div class="family-detail">%s</div></div>%s</div>') % (extra_attr, photo, name, detail_html, menu)

def radio(rid, label, sub, on, onclick, group=''):
    # Life Context radio (Violetka 2026-07-04, XD onboarding): selected row =
    # WHITE pill pad, dot = solid BLACK. JS toggles .on on the row.
    subhtml = '<div class="ap-section-desc" style="margin:4px 0 0;">%s</div>' % sub if sub else ''
    return ('<div class="ap-toggle-row set-radio-row%s" id="%s" data-radio-group="%s" onclick="%s" style="padding:13px 20px;border-bottom:1px solid rgba(0,0,0,0.06);">'
            '<div style="flex:1;padding-right:16px;"><div class="ap-toggle-label">%s</div>%s</div>'
            '<span class="set-radio" style="width:20px;height:20px;border:1.5px solid rgba(0,0,0,0.4);border-radius:50%%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">'
            '<span style="width:10px;height:10px;border-radius:50%%;background:#000;opacity:%s;transition:opacity 0.2s ease-out;"></span></span></div>') % (' on' if on else '', rid, group, onclick, label, subhtml, '1' if on else '0')

def addbtn(label, click):
    # Circle aligns with the field zone (the 100 line) — profile canon:
    # ".ci-add-btn align with fields"; the old 8px offset was ad-hoc.
    return '<div class="ci-add-btn" style="margin:10px 0 0;" onclick="%s"><div class="ci-add-btn-circle"><img src="img/plus-circle.png" srcset="img/plus-circle.png 1x, img/plus-circle@2x.png 2x" alt="" width="20" height="20"></div><span class="ci-add-btn-text">%s</span></div>' % (click, label)

def inputf(pid, placeholder, label, typ='text', oninput=''):
    oi = ' oninput="%s"' % oninput if oninput else ''
    return ('<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="%s" id="%s" placeholder="%s"%s></div><div class="ci-edit-label">%s</div></div>') % (typ, pid, placeholder, oi, label)

def savebtn_raw(click, label='Save'):
    return ('<div class="ei-save-btn-wrap" onclick="%s" ontouchstart="this.classList.add(\'touching\')" ontouchend="setTimeout(()=>this.classList.remove(\'touching\'),300)"><span class="ei-save-btn-label">%s</span><span class="ei-save-btn-dash"></span><span class="ei-save-btn-circle"><svg class="ei-save-btn-arrow" width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l7 7-7 7"/></svg></span></div>') % (click, label)

def savebtn(click, label='Save'):
    return actionrow(savebtn_raw(click, label))

def actionrow(*items):
    """ONE bottom-right action row (v15.2): secondary pills LEFT, arrow primary LAST.
    Full-bleed (v21.70): the row adds NOTHING — the canonical .ei-save-btn-wrap
    carries its own 28/30/30 margins and must land 30 from the CARD edge."""
    return '<div class="ee-field set-actionrow">%s</div>' % ''.join(items)

EYE_SVG = '<svg class="pw-icon-eye" xmlns="http://www.w3.org/2000/svg" width="21.505" height="16.499" viewBox="0 0 21.505 16.499"><path d="M4780.484-520.5a10.391,10.391,0,0,1-6.19-2.025,10.45,10.45,0,0,1-3.757-5.153.99.99,0,0,1,0-.64,10.447,10.447,0,0,1,3.756-5.156,10.391,10.391,0,0,1,6.192-2.027,10.388,10.388,0,0,1,6.189,2.025,10.449,10.449,0,0,1,3.757,5.153.983.983,0,0,1,0,.64,10.44,10.44,0,0,1-3.755,5.156A10.388,10.388,0,0,1,4780.484-520.5Zm0-10.5a3,3,0,0,0-3,3,3,3,0,0,0,3,3,3,3,0,0,0,2.995-3A3,3,0,0,0,4780.484-531Z" transform="translate(-4769.731 536.25)" fill="none" stroke="#000" stroke-linecap="round" stroke-width="1.5"/></svg>'
EYE_SLASH_SVG = '<svg class="pw-icon-slash" style="display:none;" xmlns="http://www.w3.org/2000/svg" width="21.5" height="20.121" viewBox="0 0 21.5 20.121"><path d="M3.967,8.223A10.5,10.5,0,0,0,1.934,12a10.421,10.421,0,0,0,12.845,7.1M6.2,6.228A10.335,10.335,0,0,1,11.934,4.5a10.447,10.447,0,0,1,10,7.5,10.516,10.516,0,0,1-4.265,5.774M6.2,6.228,2.993,3M6.2,6.228l3.626,3.65m7.843,7.894L20.876,21m-3.207-3.228-3.626-3.65m0,0a3.014,3.014,0,0,0,0-4.243,2.967,2.967,0,0,0-4.215,0m4.214,4.242L9.828,9.88" transform="translate(-1.184 -1.939)" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>'

def eyebtn(onclick):
    """Canonical reveal toggle (onboarding pw-toggle): eye <-> eye-slash, info-icon opacity 0.33->1."""
    return ('<button type="button" aria-label="Show password" style="background:none;border:none;cursor:pointer;padding:0;display:inline-flex;align-items:center;opacity:0.33;transition:opacity 0.2s ease-out;flex-shrink:0;" '
            'onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.33" onclick="event.stopPropagation();%s">' % onclick) + EYE_SVG + EYE_SLASH_SVG + '</button>'

def editbtn(onclick):
    """Canonical Edit button (.ci-edit-btn-wrap) — text + pencil circle, white circle
    on hover. Full-bleed row (v21.70): the circle lands ~11 from the CARD edge,
    exactly like Essential Info's Edit (measured live)."""
    return ('<div class="ee-field set-editrow">'
            '<div class="ci-edit-btn-wrap" onclick="%s"><span class="ci-edit-text">Edit</span><div class="ci-edit-icon-wrap"></div></div></div>') % onclick

def pwpad():
    """Password read pad with reveal eye."""
    return ('<div class="ee-pad" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">'
            '<span class="ee-pad-val" id="setPwVal">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</span>'
            + eyebtn('setPwReveal(this)') +
            '</div><div class="data-label ee-pad-below-lbl" style="padding-left:20px;">Password</div>')

def pwinput(pid, placeholder, label, oninput=''):
    """Password input with reveal eye inside the canonical input wrap."""
    oi = ' oninput="%s"' % oninput if oninput else ''
    head = ('<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap" style="position:relative;">'
            '<input type="password" id="%s" placeholder="%s"%s style="padding-right:40px;box-sizing:border-box;width:100%%;">'
            '<span style="position:absolute;right:4px;top:50%%;transform:translateY(-50%%);">') % (pid, placeholder, oi)
    tail = '</span></div>' + ('<div class="ci-edit-label">' + label + '</div>' if label else '') + '</div>'
    return head + eyebtn('setPwEye(this)') + tail

def glow(pct, color):
    return '<div class="progress-bar" style="margin-top:6px;"><div class="progress-fill" style="width:%d%%;background:%s;box-shadow:inset 0px 1px 0px rgba(255,255,255,0.47),0px 0px 6px %s80;"></div></div>' % (pct, color, color)

vbadge = lambda txt: '<span style="display:inline-flex;align-items:center;font:400 12px/15px Inter,sans-serif;color:rgba(0,0,0,0.5);">' + dot(GREEN) + txt + '</span>'

# ── AI Advisor strip (Epic 4.1 / spec 2.5 — dynamic recommendation) ──
def advisor(text, action_label, action_click):
    return ('<div class="ee-pad set-advisor" style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">'
            + '<span class="aa-sec-info-icon"></span>' +
            '<span class="set-advisor-text" style="font:400 13px/18px Inter,sans-serif;color:#000;flex:1;">%s</span>'
            '<a class="ci-inline-action" style="white-space:nowrap;" href="#" onclick="event.preventDefault();%s">%s</a>'
            '</div>') % (text, action_click, action_label)

# ═════════ CARD 1 — ACCOUNT & PROFILE VERIFICATION ═════════
c1 = '<p class="section-desc">Your login and identity. Personal details sync with My Profile — edit them in either place.</p>\n' + '\n'.join([

 entry('user','Profile &amp; Legal Context','Sarah Johnson · United States',
   '<div id="setLegalRead">'
   + editbtn('setLegalMode(true)')
   + pad('Sarah Johnson','Full Legal Name','setLgNameRead')
   + fieldrow(('<span id="setLgDobRead">July 22, 1980</span>','Date of Birth'),('<span id="setLgCitRead">United States</span>','Primary Citizenship'),('<span id="setLgResRead">Germany</span>','Country of Residence'),('<span id="setLgMarRead">Married</span>','Marital Status'),('<span id="setLgJurRead">Auto — Germany (residence)</span>','Legal Jurisdiction'))
   + note('Name and birth date lock after identity verification — re-verify to change them. Your citizenship and country of residence decide which inheritance law applies to your plan.')
   + savebtn("navigateTo('profile')",'My Profile')
   + '</div>'
   + '<div id="setLegalEditBox" style="display:none;">'
   + '<div id="setLegalLockNote" style="display:none;">' + advisor('<b style="font-weight:600;">Name and birth date are locked</b> — your verified identity guarantees them. Changing either means verifying again.','Re-verify',"window.location.href='profile.html#verify'") + '</div>'
   + '<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="text" id="setLgName" value="Sarah Johnson" placeholder="Full Legal Name"></div><div class="ci-edit-label" id="setLgNameLbl">Full Legal Name</div></div>'
   + '<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="text" id="setLgDob" value="July 22, 1980" placeholder="Date of Birth"></div><div class="ci-edit-label" id="setLgDobLbl">Date of Birth</div></div>'
   + pickrow(picker('setLgCit','United States','Primary Citizenship',['United States','Germany','Bulgaria','United Kingdom','France','Other'],190),
             picker('setLgRes','Germany','Country of Residence',['Germany','United States','Bulgaria','United Kingdom','France','Other'],190))
   + pickrow(picker('setLgMar','Married','Marital Status',['Single','Married','Registered Partnership','Divorced','Widowed'],190),
             picker('setLgJur','Auto — matches residence','Legal Jurisdiction',['Auto — matches residence','Germany','United States','Bulgaria'],220))
   + note('Saving updates My Profile too — one identity, one record.')
   + savebtn('setLegalSave()') + '</div>'),

 entry('mail','Contact Information','sarah.johnson@email.com · ' + col('Verified',GREEN),
   '<div id="setContactRead">'
   + editbtn('setContactEdit(true)')
   + pad('sarah.johnson@email.com','Primary E-mail (Login)')
   + pad('s.johnson_80@email.com','Secondary E-mail')
   + pad('+359 888 123 456','Phone Number')
   + '<div class="ee-field" style="display:flex;gap:24px;flex-wrap:wrap;padding:0 20px;">' + vbadge('E-mail verified') + vbadge('Phone verified') + '</div>'
   + '</div>'
   + '<div id="setContactEditBox" style="display:none;">'
   + '<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="email" id="setCiEmail" value="sarah.johnson@email.com" placeholder="Primary E-mail"></div><div class="ci-edit-label">Primary E-mail (Login) — change requires confirmation from both addresses</div></div>'
   + '<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="email" id="setCiEmail2" value="s.johnson_80@email.com" placeholder="Secondary E-mail"><a class="ci-inline-action" style="position:absolute;right:0;top:50%;transform:translateY(-50%);" href="#" onclick="event.preventDefault();setMakePrimary()">Make Primary</a></div><div class="ci-edit-label">Secondary E-mail — can become your login</div></div>'
   + '<div class="ci-edit-field-row ci-phone-row" style="padding:0;margin:0 0 20px;display:flex;gap:20px;align-items:flex-start;">'
     + '<div class="ci-edit-field ci-phone-code-field" style="padding:0;"><div class="ee-input-wrap" data-cc="1" data-options=\'[{"f":"bg","c":"+359","n":"Bulgaria"},{"f":"us","c":"+1","n":"United States"},{"f":"ca","c":"+1","n":"Canada"},{"f":"gb","c":"+44","n":"United Kingdom"},{"f":"de","c":"+49","n":"Germany"},{"f":"fr","c":"+33","n":"France"},{"f":"it","c":"+39","n":"Italy"},{"f":"es","c":"+34","n":"Spain"},{"f":"nl","c":"+31","n":"Netherlands"},{"f":"gr","c":"+30","n":"Greece"}]\' data-pick="setCiCode" style="cursor:pointer;"><span class="ee-input-value" id="setCiCode"><span class="ee-cc-flag" data-cc-flag="bg"></span><span class="ee-cc-code">+359</span></span><span class="ee-input-chevron"></span></div><div class="ci-edit-label">Country Code</div></div>'
     + '<div class="ci-edit-field" style="flex:1;padding:0;"><div class="ci-edit-input-wrap"><input type="tel" id="setCiPhone" value="888 123 456" placeholder="Phone Number"></div><div class="ci-edit-label">Phone Number — verified with a one-time code</div></div>'
   + '</div>'
   + savebtn('setContactSave()') + '</div>'),

 entry('check','Identity Verification', col('Unverified','#FF0000') + ' · Evrotrust',
   pad('<span id="setKycStatus" style="display:inline-flex;align-items:center;gap:8px;color:#FF0000;">' + UNVER_BADGE + 'Unverified</span>','Verification Status')
   + pickrow(picker('setKycValue','Evrotrust','Verification Method',['Evrotrust','National eID'],180))
   + note('Document + selfie. Verification locks your legal name and birth date, and enables automated death verification in supported countries. If it fails, you can retry.', 4)
   + savebtn('setVerifyWizard()','Verify Now'), rowid='setEKycRow'),

 entry('key','Password','Last changed June 2, 2026',
   '<div id="setPwRead">' + editbtn('setPwToggle(true)') + pwpad() + '</div>'
   + '<div id="setPwEdit" style="display:none;">'
   + pwinput('setPwCur','••••••••••','Current Password')
   + pwinput('setPwNew','••••••••••','Create Password','setPwMeter(this.value)')
   + '<div class="password-strength-card" id="setPsCard"><div class="ps-title">Password Strength</div><div class="ps-bar"><div class="ps-bar-fill"></div></div><div class="ps-status" id="setPwStrength">Empty</div></div>'
   + '<p class="password-helper-text set-pw-helper">Your password should be at least 8 characters long, contain uppercase and lowercase letters, a number, and a special character.</p>'
   + pwinput('setPwRep','••••••••••','Confirm Password')
   + '<div style="margin-top:14px;">' + rows(toggle('Sign out of all other devices', True, 'pw-signout')) + '</div>'
   + savebtn('setPwSave()') + '</div>'),

 entry('doc','Your Data','Export or delete your data',
   rows(listrow('Export my data', action('JSON',"setExportFlow('JSON')") + action('CSV',"setExportFlow('CSV')"), 'A complete copy of everything in your plan'),
        listrow('Delete your account', action('Delete','setDeleteAccount()',red=True), 'Permanent — everything is removed for good'))
   + note('Deleting removes your data for good. Anyone whose plan you help with will be told your role has ended. What the law makes us keep, and for how long:', 8)
   + fieldrow(('30 days','Plan content, vault &amp; letters'),('90 days','Encrypted backups'),('10 years','Invoices — accounting law'),('5 years','Consent &amp; audit — legal defence'))),
])

# ═════════ CARD 2 — SECURITY ═════════
c2 = ('<p class="section-desc">Extra protection for your account — and for everything your plan holds.</p>\n'
 + '<div style="padding:0 0 8px;" id="setAdvisorWrap">' + advisor('You haven’t added a <b style="font-weight:600;">security key</b>. It’s the <b style="font-weight:600;">strongest protection</b> for plans with a Vault.','Add Key',"setStub('Security Key','Register a hardware key (FIDO2 / passkey) as your second factor — the strongest protection available.','Continue')") + '</div>\n'
 + '\n'.join([

 entry('shield','Two-Factor Authentication', col('On',GREEN) + ' · Authenticator App',
   rows(toggle('Two-Factor Authentication (2FA)', True, '2fa'))
   + '<div id="set2faMethods">'
   + '<div class="ee-field" style="padding:0 20px;"><div class="data-label" style="margin:8px 0 6px;">Method</div></div>'
   + rows(radio('tfaBio','Biometrics — Passkey','Face ID or fingerprint on your devices — phishing-proof, nothing to type', False, "setRadioGroup('tfa','tfaBio')", 'tfa'),
          radio('tfaApp','Authenticator App','Recommended — 6-digit codes, refresh every 30 seconds', True, "setRadioGroup('tfa','tfaApp')", 'tfa'),
          radio('tfaSms','SMS to +359 ··· 456','Backup — a code texted to your verified phone', False, "setRadioGroup('tfa','tfaSms')", 'tfa'),
          radio('tfaKey','Security Key','Hardware key (FIDO2)', False, "setRadioGroup('tfa','tfaKey')", 'tfa'))
   + savebtn('set2faSetup()','Update Method')
   + '</div>'),

 entry('devices','Devices &amp; Active Sessions','3 active sessions',
   viewrow('MacBook Pro · Safari','Sofia, BG · Active now — this device', grey('This device'))
   + viewrow('iPhone 15 · PlanAfter App','Sofia, BG · Active now', action('Revoke',"setRevokeSession(this,'iPhone 15')",red=True))
   + viewrow('Chrome · Windows','Munich, DE · Last seen June 28', action('Revoke',"setRevokeSession(this,'Chrome on Windows')",red=True))
   + note('Revoking ends the session immediately and notifies you.', 4)
   + btnwrap(btn('Revoke All Sessions',"setStub('Revoke All Sessions','Signs you out everywhere except this device. You’ll sign back in with your password and second factor.','Revoke All')"))),

 entry('recover','Account Recovery','Backup codes, e-mail and phone — all set',
   viewrow('10 one-time codes','Backup Codes — each works once, shown only once', action('Generate','setBackupCodes()'))
   + viewrow('s.johnson_80@email.com · ' + col('Verified',GREEN),'Recovery E-mail', action('Change',"setStub('Recovery E-mail','Your recovery e-mail receives account-restore links. Changing it requires confirmation from both addresses.','Continue')"))
   + viewrow('+359 888 111 222 · ' + col('Verified',GREEN),'Recovery Phone — verified with a one-time code', action('Change',"setStub('Recovery Phone','Used for critical account alerts and recovery. Verified with a one-time code.','Continue')"))
   + viewrow('<span style="color:rgba(0,0,0,0.5);">Not set</span>','Security Questions — for account restoration', action('Set Up',"setStub('Security Questions','Choose questions only you can answer. Used to restore access if your account is ever compromised.','Set Up')"))),

 entry('bellalert','Security Alerts','Always on — you choose the channels',
   rows(listrow('New device sign-ins', '<a class="ci-inline-action" id="alertCh-login" href="#" onclick="event.preventDefault();event.stopPropagation();setAlertChannels(\'login\',\'New device sign-ins\')">E-mail · Push</a>'),
        listrow('Password &amp; two-factor changes', '<a class="ci-inline-action" id="alertCh-pass" href="#" onclick="event.preventDefault();event.stopPropagation();setAlertChannels(\'pass\',\'Password &amp; two-factor changes\')">E-mail · Push</a>'),
        listrow('Recovery method changes', '<a class="ci-inline-action" id="alertCh-recovery" href="#" onclick="event.preventDefault();event.stopPropagation();setAlertChannels(\'recovery\',\'Recovery method changes\')">E-mail</a>'),
        listrow('Someone is given a role in your plan', '<a class="ci-inline-action" id="alertCh-role" href="#" onclick="event.preventDefault();event.stopPropagation();setAlertChannels(\'role\',\'Someone is given a role in your plan\')">E-mail · Push</a>'))
   + note('Every alert always goes to your e-mail — that can never switch off. Push and SMS are yours to add, per alert.', 8)
   + '<div class="ee-field" style="display:flex;justify-content:flex-end;padding:0 20px;margin-top:6px;"><a class="ci-inline-action" href="#" onclick="event.preventDefault();setGoAuditLog()">See every event &rarr; Audit Log</a></div>'
   + actionrow(savebtn_raw("setStub('Test Alert','We send a test security alert to every channel you chose — check that it lands where you expect.','Send Test')",'Send Test Alert'))),

 entry('clock','Session Timeout','Signs you out after 15 minutes idle',
   pickrow(picker('setIdleValue','After 15 minutes of inactivity','Inactivity Timer',['After 10 minutes of inactivity','After 15 minutes of inactivity','After 30 minutes of inactivity'],260))
   + note('A 30-second warning appears first, then we sign you out.', 4), subid='setIdleSub'),
]))

C3_VISIBILITY = entry('eye','What They Can See','Executors: structure only · Limited',
   rows(toggle('Executors can preview my plan structure (never the content)', False, 'pv-exec'))
   + pickrow(picker('setActVis','Limited','Activity Visibility for Trusted Contacts',['Private','Limited','Full']))
   + note('What the people in your plan see before anything activates. Content opens only by your access rules.', 4), show='sponsored,self,family,grace,seat,gifted')

# ═════════ CARD 3 — LEGACY MODE ═════════
c3 = '<p class="section-desc">How your plan switches on when you can no longer manage it — and who carries it forward.</p>\n' + '\n'.join([

 entry('lock','Legacy Mode','Needs an active plan',
   pad('Legacy Mode is part of an active plan','Locked')
   + note('Your Legacy settings — activation, roles and access — switch on when you have a plan of your own.', 4)
   + savebtn("setPlanFlow('become')",'Become a Plan Owner'), show='free,invited,legacy'),

 entry('heart','Plan Activation Method','Executor Activation',
   rows(radio('actExec','Executor Activation','A verified executor uploads your death certificate; we validate it against the official registry', True, "setActMethod('exec')"),
        radio('actDMS','Inactivity Check-In','If you stay inactive past your chosen period and don’t answer our check-ins, activation begins', False, "setActMethod('dms')"))
   + '<div id="execConfig" style="padding-top:12px;">'
   + pickrow(picker('setDeathVerValue','Automated Registry Check','Death Verification',['Automated Registry Check','Manual Report + Certificate','eID Proof'],250),
             picker('setGraceValue','7 days','Activation Delay (Grace)',['3 days','7 days','14 days'],160))
   + '<div class="ee-field" style="padding:0 20px;"><div class="data-label" style="margin:8px 0 6px;">Notify on activation</div></div>'
   + rows(listrow('<b style="font-weight:600;">You</b> — every channel, immediately', grey('Always On'), static=True),
          toggle('Executor', True, 'na-exec'), toggle('Beneficiaries', True, 'na-benef'), toggle('Family Contact', False, 'na-family'))
   + note('If a certificate is uploaded while you are alive, nothing opens during the grace window — every channel gets a one-tap &ldquo;I&rsquo;m alive&rdquo; check. Cancelling freezes the request for review and records the attempt in your Audit Log.', 4)
   + '<div class="ee-field" style="display:flex;justify-content:flex-end;padding:0 20px;margin-top:6px;"><a class="ci-inline-action" href="#" onclick="event.preventDefault();setAlivePreview()">Preview the &ldquo;I&rsquo;m Alive&rdquo; Check</a></div>'
   + note('Your executor must verify their identity before they can act. PlanAfter facilitates activation but does not replace a notary.', 4)
   + '</div>'
   + '<div id="dmsConfig" style="display:none;padding-top:12px;">'
   + pickrow(picker('setCheckinValue','Quarterly','Check-In Frequency',['Monthly','Quarterly','Every 6 months'],180),
             picker('setMissedValue','After 2 missed check-ins','Escalation Threshold',['After 2 missed check-ins','After 3 missed check-ins','After 5 missed check-ins'],240),
             picker('setDmsGraceValue','7 days','Activation Delay (Grace)',['7 days','14 days','30 days'],160))
   + '<div class="ee-field" style="padding:0 20px;"><div class="data-value" style="font-size:14px;" id="setDmsDerived">Quarterly &times; 2 missed &rarr; activation review after ~6 months, then a 7-day grace</div><div class="data-label">One clock — check-ins set the trigger</div></div>'
   + '<div class="ee-field" style="padding:0 20px;"><div class="data-label" style="margin:8px 0 6px;">Check-in reminders via</div></div>'
   + rows(toggle('E-mail', True, 'ri-email'), toggle('SMS', True, 'ri-sms'), toggle('Push', False, 'ri-push'))
   + note('Before anything activates we try to reach you directly, then your emergency contacts.', 4)
   + '</div>', subid='setActSub', show='sponsored,self,family,grace,seat,gifted'),

 entry('doc','Your Data After Death','Deliver as configured',
   pickrow(picker('setAfterDeathValue','Deliver my plan as configured','My Directive',['Deliver my plan as configured','Delete everything not yet delivered','My heirs decide — statutory rules']))
   + note('Your directive is recorded and versioned. Where national law allows (e.g. France), it is binding; where heirs keep statutory rights (e.g. Bulgaria), we tell you exactly what applies — based on your Legal Jurisdiction. Activation always includes a human review before anything is released.', 4)
   + savebtn("setStub('Directive Recorded','Your after-death data directive is recorded with today’s date and appears in your Consent History.','OK')",'Record'), show='sponsored,self,family,grace,seat,gifted'),

 entry('users','Trusted Contacts &amp; Roles','3 people · ' + col('1 pending',ORANGE),
   inputf('setRosterSearch','Search by name or role…','Search your people','text','setRosterFilter(this.value)')
   + '<div id="setRosterList" style="margin-top:8px;">'
   + person('img/Profile_img_DrEmily.png','Dr. Emily White','Executor &nbsp;•&nbsp; ' + col('Accepted',GREEN) + ' &nbsp;•&nbsp; Post-mortem access',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')")], ' data-roster="dr. emily white executor accepted"')
   + person('img/Profile_img_6.png','Attorney Mark Davis','Contributor &nbsp;•&nbsp; ' + col('Pending',ORANGE) + ' &nbsp;•&nbsp; invited June 28',
      [mitem('Resend', img_icon('img/e-mail.svg'), "setStub('Resend Invitation','We resend the invitation to Attorney Mark Davis with a fresh link. He can accept or decline.','Resend')"),
       mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')")], ' data-roster="attorney mark davis contributor pending"')
   + person('img/Profile_img_7.png','Emma Johnson','Beneficiary &nbsp;•&nbsp; ' + col('Accepted',GREEN) + ' &nbsp;•&nbsp; Event-based access',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')")], ' data-roster="emma johnson beneficiary accepted"')
   + '</div>'
   + note('Roles, access timing and scope are managed in ONE place — each person’s record. People you add are notified about what PlanAfter stores about them and can object, even without an account.', 4)
   + addbtn('Add Role', 'setAddRoleFlow()')
   + actionrow(btn('Manage Roles &amp; Access',"navigateTo('family')")), show='sponsored,self,family,grace,seat,gifted'),

 C3_VISIBILITY,
])

# ═════════ CARD 4 — SUBSCRIPTION & BILLING (state-driven, Matrix Sheet 10) ═════════
MGMT = {
 'sponsored': [("Hand Over Payment","Someone else starts paying for your plan — a family member or your company. You keep full control of the plan; only the invoices change hands.","setPlanFlow('handover')","Open",False),
               ("Join Family","Enter the Family Code from a family payer to join their shared space. Your plan and your data move with you unchanged.","setPlanFlow('joinfamily')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Everything keeps working until your renewal date — nothing locks today.","setCancelPlan()","Cancel Plan",True)],
 'spie':      [("Take Over Plan","You start paying with your own payment method — your sponsor is notified and everything else stays exactly as it is.","setPlanFlow('takeover')","Open",False),
               ("Join Family","Enter the Family Code from a family payer to join their shared space. Your plan and your data move with you unchanged.","setPlanFlow('joinfamily')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Your sponsor is notified — nothing locks today.","setCancelPlan()","Cancel Plan",True)],
 'spip':      [("Take Over Plan","You start paying with your own payment method — your sponsor is notified and everything else stays exactly as it is.","setPlanFlow('takeover')","Open",False),
               ("Join Family","Enter the Family Code from a family payer to join their shared space. Your plan and your data move with you unchanged.","setPlanFlow('joinfamily')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Your sponsor is notified — nothing locks today.","setCancelPlan()","Cancel Plan",True)],
 'spfe':      [("Take Over Plan","You start paying with your own payment method — your sponsor is notified and the whole family keeps access unchanged.","setPlanFlow('takeover')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. The whole family keeps access until the renewal date.","setCancelPlan()","Cancel Plan",True)],
 'spfp':      [("Take Over Plan","You start paying with your own payment method — your sponsor is notified and the whole family keeps access unchanged.","setPlanFlow('takeover')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. The whole family keeps access until the renewal date.","setCancelPlan()","Cancel Plan",True)],
 'self':      [("Upgrade to Family","Turns your plan into one shared family space — a full account for every member, and you stay the payer. Your own plan continues unchanged.","setPlanFlow('addfamily')","Open",False),
               ("Hand Over Payment","Someone else starts paying for your plan — a family member or your company. You keep full control of the plan; only the invoices change hands.","setPlanFlow('handover')","Open",False),
               ("Join Family","Enter the Family Code from a family payer to join their shared space. Your plan and your data move with you unchanged.","setPlanFlow('joinfamily')","Open",False),
               ("Pause Plan","Billing stops and your whole plan is kept exactly as it is, read-only. Resume anytime and continue where you left off.","setPlanFlow('pause')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Everything keeps working until your renewal date — nothing locks today.","setCancelPlan()","Cancel Plan",True)],
 'selfp':     [("Upgrade to Family","Turns your plan into one shared family space — a full account for every member, and you stay the payer. Your own plan continues unchanged.","setPlanFlow('addfamily')","Open",False),
               ("Hand Over Payment","Someone else starts paying for your plan — a family member or your company. You keep full control of the plan; only the invoices change hands.","setPlanFlow('handover')","Open",False),
               ("Pause Plan","Billing stops and your whole plan is kept exactly as it is, read-only. Resume anytime and continue where you left off.","setPlanFlow('pause')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Everything keeps working until your renewal date — nothing locks today.","setCancelPlan()","Cancel Plan",True)],
 'familyp':   [("Add Family Member","Adds a seat (€100/yr on Premium) and sends an invitation with your Family Code. The new member gets a full Premium account of their own.","setPlanFlow('addfamily')","Open",False),
               ("Hand Over Payment","Someone else starts paying for your plan — a family member or your company. You keep full control of the plan; only the invoices change hands.","setPlanFlow('handover')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Everything keeps working until your renewal date — the whole family keeps access until then.","setCancelPlan()","Cancel Plan",True)],
 'family':    [("Add Family Member","Adds a seat (€50/yr on Essential) and sends an invitation with your Family Code. The new member gets a full account of their own.","setPlanFlow('addfamily')","Open",False),
               ("Hand Over Payment","Someone else starts paying for your plan — a family member or your company. You keep full control of the plan; only the invoices change hands.","setPlanFlow('handover')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Everything keeps working until your renewal date — the whole family keeps access until then.","setCancelPlan()","Cancel Plan",True)],
 'grace':     [("Hand Over Payment","Someone else takes over the payment and your plan is restored right away — a family member or your company.","setPlanFlow('handover')","Open",False),
               ("End your plan","Your data stays saved and you can return anytime. Ending the plan also ends the payment reminders.","setCancelPlan()","Cancel Plan",True)],
 'free':      [("Hand Over Payment","Someone covers you — a family member or your company pays, and you get a full plan of your own.","setPlanFlow('handover')","Open",False),
               ("Join Family","Enter the Family Code from a family payer to join their shared space and get a full account.","setPlanFlow('joinfamily')","Open",False),
               ("Delete your account","Deleting is permanent. It lives in one place — Your Data — together with your export options and the retention schedule.","setGoYourData()","Open",True)],
 'invited':   [("Join Family","Enter the Family Code from a family payer to join their shared space and get a full account.","setPlanFlow('joinfamily')","Open",False)],
 'seat':      [("Take Over My Seat","You start paying the €50/yr for your own seat — Sarah is no longer charged, and everything else stays exactly as it is.","paSeatTakeover()","Open",False),
               ("Leave Family","You keep your account and all your data as a free PlanAfter account. Sarah is notified and her next invoice drops by one seat.","setStub('Leave Family','You keep your account and all your data as a free PlanAfter account. Sarah is notified and stops paying for your seat.','Leave')","Open",True)],
 'seatp':     [("Take Over My Seat","You start paying the €100/yr for your own Premium seat — Sarah is no longer charged, and everything else stays exactly as it is.","setStub('Take Over My Seat','You start paying €100/yr for your own seat with your payment method. Sarah is no longer charged — she is notified.','Take Over')","Open",False),
               ("Leave Family","You keep your account and all your data as a free PlanAfter account. Sarah is notified and her next invoice drops by one seat.","setStub('Leave Family','You keep your account and all your data as a free PlanAfter account. Sarah is notified and stops paying for your seat.','Leave')","Open",True)],
 'gifted':    [("Make It Yours","Take the plan over with your own payment method — everything continues exactly as it is when the gift ends.","setPlanFlow('become')","Open",False)],
 'legacy':    [("Become a Plan Owner","Start a plan of your own alongside the one left to you. Your Legacy access stays exactly as it is.","setPlanFlow('become')","Open",False),
               ("End Legacy Mode","You lose access to the plan left to you — the documents, letters and instructions it holds. You can rejoin later only if the executor re-invites you.","setCancelPlan()","End",True)],
}
def mgmt_rows(items):
    out = []
    for label, info, click, lbl, red in items:
        out.append('<div class="set-mgmt-row">'
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;">'
            '<span style="font:600 14px/20px Inter,sans-serif;color:#000;display:inline-flex;align-items:center;gap:8px;">%s<span class="aa-sec-info-icon"></span></span>%s</div>'
            '<div class="set-mgmt-info">%s</div></div>' % (label, action(lbl, click, red=red), info))
    return ''.join(out)

PLAN_BODY = {
 'sponsored': band('covered','Family Essential','Your seat — covered by Allianz Insurance')
   + fieldrow(('April 17, 2027','Renewal Date'),('Allianz Insurance','Covers Your Seat'),('<span id="paSarahNext">€50</span>','Next Charge — extra seats you pay · Visa •••• 4242'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">3.4 GB of 10 GB</span><span class="data-label" style="margin:0;">34%</span></div>' + glow(34, GREEN) + '<div class="data-label">Storage Used (shared family space)</div></div>'
   + note('Two things are true at once: your family plan runs on Allianz — <b style="font-weight:600;">they cover YOUR seat</b> until April 17, 2027 — and <b style="font-weight:600;">you pay for the extra seats</b> (John, €50/yr).<span style="display:block;margin-top:6px;">Take over your own seat anytime; <b style="font-weight:600;">your data stays exactly as it is</b>.</span>', 4)
   + '<div class="ee-field" style="display:flex;justify-content:flex-end;padding:0 20px;margin-top:6px;"><a class="ci-inline-action" href="#" onclick="event.preventDefault();window.open(\'emails/sponsorship-ending.html\',\'_blank\')">Preview the Reminder E-mail</a></div>'
   + savebtn("setPlanFlow('takeover')",'Take Over Plan'),
 'spie': band('covered','Individual Essential','Covered by Allianz Insurance')
   + fieldrow(('April 17, 2027','Renewal Date'),('Allianz Insurance','Sponsor — pays your invoices'),('€0','Next Charge — you pay nothing'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">2.1 GB of 5 GB</span><span class="data-label" style="margin:0;">42%</span></div>' + glow(42, GREEN) + '<div class="data-label">Storage Used</div></div>'
   + note('Allianz Insurance covers your Individual Essential plan until April 17, 2027. Your sponsor pays the invoices and <b style="font-weight:600;">sees nothing else — no data, no documents, no activity</b>.<span style="display:block;margin-top:6px;">If the sponsorship ends, we offer you to <b style="font-weight:600;">take the plan over</b> — nothing is deleted.</span>', 4),
 'spip': band('coveredp','Individual Premium','Covered by Allianz Insurance')
   + fieldrow(('April 17, 2027','Renewal Date'),('Allianz Insurance','Sponsor — pays your invoices'),('€0','Next Charge — you pay nothing'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">6.2 GB of 20 GB</span><span class="data-label" style="margin:0;">31%</span></div>' + glow(31, GREEN) + '<div class="data-label">Storage Used</div></div>'
   + note('Allianz Insurance covers your Individual Premium plan until April 17, 2027. Your sponsor pays the invoices and <b style="font-weight:600;">sees nothing else — no data, no documents, no activity</b>.<span style="display:block;margin-top:6px;">If the sponsorship ends, we offer you to <b style="font-weight:600;">take the plan over</b> — nothing is deleted.</span>', 4),
 'spfe': band('covered','Family Essential','Covered by Allianz Insurance')
   + fieldrow(('April 17, 2027','Renewal Date'),('Allianz Insurance','Sponsor'),('€0','Next Charge — you pay nothing'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">3.4 GB of 10 GB</span><span class="data-label" style="margin:0;">34%</span></div>' + glow(34, GREEN) + '<div class="data-label">Storage Used (shared family space)</div></div>'
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">3 of 5 seats used</span><span class="data-label" style="margin:0;">2 free</span></div>' + glow(60, SPONSORED) + '<div class="data-label">Covered Seats — by Allianz Insurance</div></div>'
   + person('img/Profile_img.png','Sarah Johnson','You — Plan Owner &nbsp;&bull;&nbsp; ' + col('Active',GREEN),
      [mitem('My Profile', img_icon('img/edit.svg'), "window.location.href='profile.html'")])
   + person('img/Profile_jj.png','John Johnson','Family member &nbsp;&bull;&nbsp; ' + col('Active',GREEN) + ' &middot; seat covered by Allianz',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')"),
       mitem('Remove', TRASH_SVG, "setPlanFlow('removeseat')")])
   + person('img/Profile_img_7.png','Emma Johnson','Family member &nbsp;&bull;&nbsp; ' + col('Active',GREEN) + ' &middot; seat covered by Allianz',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')"),
       mitem('Remove', TRASH_SVG, "setPlanFlow('removeseat')")])
   + addbtn('Add Family Member — 2 seats free', "setPlanFlow('addfamily')")
   + note('Allianz Insurance covers the whole family space, free while the sponsorship runs. Extra seats beyond the sponsored 5 are <b style="font-weight:600;">€50/yr, paid by you</b>.<span style="display:block;margin-top:6px;">Allianz <b style="font-weight:600;">sees none of your data</b> — no documents, no people, no activity. They pay the invoices, <b style="font-weight:600;">nothing more</b>.</span>', 4),
 'spfp': band('coveredp','Family Premium','Covered by Allianz Insurance')
   + fieldrow(('April 17, 2027','Renewal Date'),('Allianz Insurance','Sponsor'),('€0','Next Charge — you pay nothing'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">7.8 GB of 40 GB</span><span class="data-label" style="margin:0;">20%</span></div>' + glow(20, GREEN) + '<div class="data-label">Storage Used (shared family space)</div></div>'
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">3 of 5 seats used</span><span class="data-label" style="margin:0;">2 free</span></div>' + glow(60, SPONSORED) + '<div class="data-label">Covered Seats — by Allianz Insurance</div></div>'
   + person('img/Profile_img.png','Sarah Johnson','You — Plan Owner &nbsp;&bull;&nbsp; ' + col('Active',GREEN),
      [mitem('My Profile', img_icon('img/edit.svg'), "window.location.href='profile.html'")])
   + person('img/Profile_jj.png','John Johnson','Family member &nbsp;&bull;&nbsp; ' + col('Active',GREEN) + ' &middot; seat covered by Allianz',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')"),
       mitem('Remove', TRASH_SVG, "setPlanFlow('removeseat')")])
   + person('img/Profile_img_7.png','Emma Johnson','Family member &nbsp;&bull;&nbsp; ' + col('Active',GREEN) + ' &middot; seat covered by Allianz',
      [mitem('Open Record', img_icon('img/edit.svg'), "navigateTo('family')"),
       mitem('Remove', TRASH_SVG, "setPlanFlow('removeseat')")])
   + addbtn('Add Family Member — 2 seats free', "setPlanFlow('addfamily')")
   + note('Allianz Insurance covers the whole family space, free while the sponsorship runs. Extra seats beyond the sponsored 5 are <b style="font-weight:600;">€100/yr, paid by you</b>.<span style="display:block;margin-top:6px;">Allianz <b style="font-weight:600;">sees none of your data</b> — no documents, no people, no activity. They pay the invoices, <b style="font-weight:600;">nothing more</b>.</span>', 4),
 'self': band('ie','Individual Essential','Active — paid by you')
   + fieldrow(('April 17, 2027','Renewal Date'),('€100','Next Charge — Individual Essential'),('Visa •••• 4242','Payment Source'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">2.1 GB of 5 GB</span><span class="data-label" style="margin:0;">42%</span></div>' + glow(42, GREEN) + '<div class="data-label">Storage Used</div></div>'
   + savebtn("setPlanFlow('upgrade')",'Change Plan'),
 'selfp': band('ip','Individual Premium','Active — paid by you')
   + fieldrow(('April 17, 2027','Renewal Date'),('€200','Next Charge — Individual Premium'),('Visa •••• 4242','Payment Source'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">6.2 GB of 20 GB</span><span class="data-label" style="margin:0;">31%</span></div>' + glow(31, GREEN) + '<div class="data-label">Storage Used</div></div>'
   + savebtn("setPlanFlow('upgrade')",'Change Plan'),
 'familyp': band('fp','Family Premium','One shared space — 2 seats')
   + fieldrow(('April 17, 2027','Renewal Date'),('€300','Next Charge — 2 seats included'),('2 of 2','Seats'),('Visa •••• 4242','Payment Source'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">7.8 GB of 40 GB</span><span class="data-label" style="margin:0;">20%</span></div>' + glow(20, GREEN) + '<div class="data-label">Storage Used (shared family space)</div></div>'
   + savebtn("setPlanFlow('upgrade')",'Change Plan'),
 'family': band('fe','Family Essential','One shared space — 2 seats')
   + fieldrow(('April 17, 2027','Renewal Date'),('€150','Next Charge — 2 seats included'),('2 of 2','Seats'),('Visa •••• 4242','Payment Source'))
   + '<div class="ee-field" style="padding:0 20px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><span class="data-value" style="font-size:14px;">3.4 GB of 10 GB</span><span class="data-label" style="margin:0;">34%</span></div>' + glow(34, GREEN) + '<div class="data-label">Storage Used (shared)</div></div>'
   + savebtn("setPlanFlow('upgrade')",'Change Plan'),
 'grace': band('alert','Individual Essential','Payment failed — grace until July 10')
   + fieldrow(('July 10, 2026','Grace Period Ends'),('July 6, 2026','Next Automatic Retry'),('Visa •••• 4242 — declined','Payment Source'))
   + note('Your plan and data are safe. Update your card before the grace period ends to keep full access.', 4)
   + '<div class="ee-field" style="display:flex;justify-content:flex-end;padding:0 20px;margin-top:6px;"><a class="ci-inline-action" href="#" onclick="event.preventDefault();window.open(\'emails/payment-failed.html\',\'_blank\')">Preview the E-mail</a></div>'
   + actionrow(btn('Use PayPal Instead',"setStub('Use PayPal Instead','We switch this renewal to your verified PayPal account and retry right away. You can switch back anytime.','Switch &amp; Retry')"), savebtn_raw("setPlanFlow('payment')",'Update Payment')),
 'free': band('start','Become a Plan Owner','Free account — plans from €100/yr')
   + note('Everything you add now is saved and stays yours. Start a plan to organize, protect and share it with the people you love.', 4)
   + savebtn("setPlanFlow('become')",'Start Your Plan'),
 'seat': pad('Family seat — covered by <b style="font-weight:600;">Sarah Johnson</b>','Your Access','paSeatPad')
   + fieldrow(('April 17, 2027','Access Until'),('&euro;0','Next Charge — Sarah pays'),('Family Essential','Plan'))
   + note('Sarah covers your seat in the family plan. You have a full account of your own — invoices for the seat go to her.', 4),
 'seatp': pad('Family Premium seat — covered by <b style="font-weight:600;">Sarah Johnson</b>','Your Access')
   + fieldrow(('April 17, 2027','Access Until'),('&euro;0','Next Charge — Sarah pays'),('Family Premium','Plan'))
   + note('Sarah covers your seat in the family plan. You have a full Premium account of your own — invoices for the seat go to her.', 4),
 'gifted': pad('Individual Essential — a gift from <b style="font-weight:600;">Sarah Johnson</b>','Your Plan')
   + fieldrow(('March 3, 2027','Gift Runs Until'),('&euro;0','Next Charge — nothing while the gift is active'))
   + note('When the gift period ends we offer you to take the plan over. Nothing is deleted either way — your data stays yours.', 4),
 'legacy': pad('Legacy Mode — &euro;12 / yr','Your Access — plan of Margaret Johnson')
   + fieldrow(('March 3, 2027','Renewal Date'),('&euro;12','Next Charge'),('Visa &bull;&bull;&bull;&bull; 4242','Payment Source'))
   + note('Legacy Mode keeps your access to the plan left to you — the documents, letters and instructions stay available for as long as you renew.', 4),
 'invited': band('start','Become a Plan Owner','Free account — your invited roles stay active')
   + note('Your roles in other plans stay exactly as they are (see Plans Shared With Me). Start a plan of your own to organize, protect and share what matters to you.', 4)
   + savebtn("setPlanFlow('become')",'Start Your Plan'),
}
PLAN_SUB = {
 'seat': 'Family seat — covered by Sarah Johnson',
 'seatp': 'Family Premium seat — covered by Sarah Johnson',
 'gifted': 'Gift from Sarah Johnson · until March 3, 2027',
 'legacy': 'Legacy Mode · €12 / yr — plan of Margaret Johnson',
 'sponsored': 'Family Essential · your seat ' + col('Covered',SPONSORED),
 'spie': 'Individual Essential · ' + col('Covered',SPONSORED),
 'spip': 'Individual Premium · ' + col('Covered',SPONSORED),
 'spfe': 'Family Essential · 3 of 5 seats · ' + col('Covered',SPONSORED),
 'spfp': 'Family Premium · 3 of 5 seats · ' + col('Covered',SPONSORED),
 'self': 'Individual Essential · ' + col('Active',GREEN),
 'selfp': 'Individual Premium · ' + col('Active',GREEN),
 'family': 'Family Essential · 2 seats',
 'familyp': 'Family Premium · 2 seats',
 'grace': col('Payment Failed',RED) + ' · grace until July 10',
 'free': 'Free account — start your plan',
 'invited': 'Free account — invited roles active',
}

c4 = ('<p class="section-desc">Who pays for what — your plan, your people, your gifts.</p>\n'
 + '<div class="ee-field" style="display:flex;justify-content:flex-end;padding:0;margin:-6px 0 10px;"><div class="set-demo-tool" style="width:280px;">'
 + picker('setViewerValue','Sarah — Plan Owner','Viewing As (demo) — enter another account',['Sarah — Plan Owner','John — family seat','Robert — gift recipient'],230)
 + '<div id="setStateWrap">'
 + picker('setStateValue','Sponsored by Company — My Seat · I Pay Family Seats','Preview Account State (demo)',['Sponsored by Company — Individual · Essential','Sponsored by Company — Individual · Premium','Sponsored by Company — Family · Essential','Sponsored by Company — Family · Premium','Sponsored by Company — My Seat · I Pay Family Seats','Sponsored by Family Member — Family · Essential','Sponsored by Family Member — Family · Premium','Individual · Essential — Self-Paid','Individual · Premium — Self-Paid','Family · Essential — Payer','Family · Premium — Payer','Payment Failed — Grace Period','Free — Registered, No Plan Active','Free — Invited Roles','Legacy Mode — €12/yr'],230)
 + '</div>'
 + ('<div id="setSponsorFields" hidden>'
    '<div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="text" id="setSponsorName" value="Allianz Insurance" oninput="paSponsorInput()"></div><div class="ci-edit-label">Sponsor Organization</div></div>'
    '<div id="setSponsorSeatsWrap"><div class="ci-edit-field" style="padding:0;margin:0 0 20px;"><div class="ci-edit-input-wrap"><input type="number" id="setSponsorSeats" value="5" min="3" oninput="paSponsorInput()"></div><div class="ci-edit-label">Seats They Cover</div></div></div>'
    '</div>')
 + '</div></div>\n'
 + '<div id="paLinkBanner" hidden><div class="ee-pad" style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">' + ico(P['bell']) + '<span id="paLinkBannerText" style="font:400 13px/18px Inter,sans-serif;color:#000;flex:1;"></span></div></div>\n'
 + '<div id="setGraceBanner" hidden>' + '<div class="ee-pad" style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">' + ico(P['bell']) + '<span style="font:400 13px/18px Inter,sans-serif;color:%s;flex:1;">We couldn’t process your payment. Your plan and data are safe. Update your card within 7 days to keep full access.</span>' % RED + '<button class="set-alert-btn" type="button" onclick="setPlanFlow(\'payment\')">Update Card</button></div></div>\n' % ()
 + '\n'.join([

 entry('chart','Current Plan', states(PLAN_SUB), statediv({k: PLAN_BODY[k] + '<div class="data-label" style="padding:16px 20px 0;margin:0;">Manage Your Plan — payment, family, pausing and ending</div>' + mgmt_rows(MGMT[k]) + note('Every change is confirmed before it happens.', 4) for k in PLAN_BODY}), rowid='setEPlanRow'),

 entry('users','People You Pay For', states({'sponsored':'1 seat · 1 gift','spie':'1 gift','spip':'1 gift','spfe':'1 gift','spfp':'1 gift','self':'1 gift','selfp':'1 gift','family':'2 seats · 1 gift','familyp':'2 seats · 1 gift'}, default='sponsored'),
   note('Gifts are paid by you for a set period. Family seats (€50/yr each) live on Family plans.')
   + '<div>'
   + '<div id="paJohnRow">' + person('img/Profile_jj.png','John Johnson','<span id="paJohnDetail">Family Seat · Essential &nbsp;•&nbsp; <span style="color:#61C553;">Active</span> · €50/yr</span>',
      [mitem('Remove', TRASH_SVG, 'paSeatCancel()')]) + '</div>'
   + '<div class="set-state" data-state="family" hidden>' + person('img/Profile_img_7.png','Emma Johnson','Family Seat · Essential &nbsp;•&nbsp; ' + col('Active',GREEN) + ' · €50 / yr',
      [mitem('Remove', TRASH_SVG, "setPlanFlow('removeseat')")]) + '</div>'
   + person('img/Profile_rs.png','Robert Smith','Gift · Individual Essential &nbsp;•&nbsp; ends March 3, 2027',
      [mitem('View Invoice', img_icon('img/download.svg'), "paShowInvoice('robert')")])
   + '</div>'
   + addbtn('Add Family Member', "setPlanFlow('addfamily')"), rowid='setEPeopleRow', show='sponsored,self,family'),

 entry('gift','Gifting','Send a plan as a gift',
   inputf('setGiftEmail','recipient@email.com','Recipient E-mail','email')
   + pickrow(picker('setGiftPlan','Individual Essential','Gifted Plan',['Individual Essential','Individual Premium'],200),
             picker('setGiftPeriod','1 year','Gift Period',['1 year','2 years'],140))
   + note('Gifts are always for a set period. The recipient pays nothing while the gift is active and has 30 days to redeem it.', 4)
   + '<div class="ee-pad" style="margin-top:14px;"><span class="ee-pad-val" id="setGiftSummary">Individual Essential · 1 year — €100.00 · Visa •••• 4242</span></div><div class="data-label ee-pad-below-lbl" style="padding-left:20px;">Order Summary</div>'
   + savebtn('setGiftSend()','Send Gift'), rowid='setEGiftRow', show='sponsored,self,family,free'),

 entry('card','Payment Methods','Visa •••• 4242 · Primary',
   rows(radio('pmVisa','Visa •••• 4242','Expires 08/28', True, "setRadioGroup('pm','pmVisa')", 'pm'),
        radio('pmPaypal','PayPal — sarah.johnson@email.com','Connected', False, "setRadioGroup('pm','pmPaypal')", 'pm'))
   + note('The selected method is charged by default for seats and gifts you pay for.', 4)
   + btnwrap(btn('Add Card',"setStub('Add Card','Add a debit or credit card. Stored securely by our payment processor — PlanAfter never sees the full number.','Continue')"),
             btn('Add SEPA',"setStub('Add SEPA','Pay by SEPA direct debit from an EU bank account (IBAN).','Continue')"),
             btn('Apply Promo Code',"setPlanFlow('promo')")), rowid='setEPayRow', show='sponsored,self,family,grace,free,legacy'),

 entry('receipt','Billing Details','<span id="setBdSub">Sarah Johnson · VAT not set</span>',
   rows(radio('bdInd','Personal','Invoices in your name', True, "setBdType('ind')", 'bdtype'),
        radio('bdCo','Company','Invoices to a business — company name + VAT ID', False, "setBdType('co')", 'bdtype'))
   + '<div id="setBdCoWrap" style="display:none;">'
   + inputf('setBdCompany','Company name','Company Name — appears on every invoice')
   + inputf('setBdVat','BG123456789','VAT ID — reverse charge where applicable')
   + '</div>'
   + inputf('setBdName','Name on invoices','Billing Name')
   + inputf('setBdAddr','Street, city, country','Billing Address')
   + inputf('setBdEmail','receipts@…','Receipt E-mail — defaults to your login e-mail','email')
   + note('Changes apply to your <b style="font-weight:600;">future invoices</b> — already issued invoices stay unchanged, as required by law. VAT is calculated from your billing country.', 4)
   + savebtn('setBdSave()'), rowid='setEBdRow', show='sponsored,self,family,grace,free,legacy'),

 entry('doc','Billing History','2 invoices · all paid',
   viewrow('Family Seat · Emma Johnson — €60.00','May 12, 2026 · INV-2026-0512 · Paid', action('View',"paShowInvoice('emma')"))
   + viewrow('Gift · Robert Smith — €120.00','March 3, 2026 · INV-2026-0303 · Paid', action('View',"paShowInvoice('robert')"))
   + note('Invoices for your own plan go to your sponsor. A failed payment triggers alerts and a grace period before anything locks.', 8), rowid='setEHistRow', show='sponsored,self,family,grace,legacy'),

 entry('link','Referrals &amp; Credits','€0 credit',
   pad('planafter.co/r/sarah-7d2f','Your Referral Link','setRefLink')
   + fieldrow(('€0.00','Credit Balance'))
   + note('Invite friends — when they subscribe, you both earn credit toward your plans.', 4)
   + savebtn('setCopyRef()','Copy Link'), rowid='setERefRow', show='sponsored,self,family'),

]))

# ═════════ CARD 5 — PREFERENCES & COMMUNICATION ═════════
c5 = '<p class="section-desc">How PlanAfter talks to you, and how the AI works for you.</p>\n' + '\n'.join([

 entry('bell','Notifications','E-mail · In-App · Immediate',
   '<div class="ee-field" style="padding:0 20px;"><div class="data-label" style="margin:0 0 6px;">Channels</div></div>'
   + rows(toggle('E-mail', True, 'ch-email'), toggle('In-App', True, 'ch-inapp'), toggle('SMS (optional)', False, 'ch-sms'))
   + pickrow(picker('setFreqValue','Immediate','Frequency',['Immediate','Daily digest','Weekly digest'],180))
   + btnwrap(btn('Send Test Notification',"setStub('Test Notification','We send a sample through your enabled channels so you can see exactly how it looks.','Send Test')"))
   + '<div class="ee-field" style="padding:0 20px;"><div class="data-label" style="margin:14px 0 6px;">What you receive</div></div>'
   + rows(toggle('Tasks &amp; Reminders', True, 'nt-tasks'), toggle('Plan Activity &amp; Sharing', True, 'nt-plan'), toggle('Gift &amp; Sponsorship Updates', True, 'nt-gift'), toggle('Anniversary &amp; Milestones', False, 'nt-anniv'))
   + '<div style="margin-top:14px;">' + btnwrap(btn('Preview E-mail Designs',"window.open('emails/index.html','_blank')")) + '</div>', subid='setNotifSub'),

 entry('doc','Billing &amp; Renewal Notices','Always on — required',
   rows(listrow('Payment confirmations &amp; invoices', grey('Always On'), static=True),
        listrow('Failed payment alerts', grey('Always On'), static=True),
        listrow('Renewal reminders — 45 days &amp; 1 day before', grey('Always On'), static=True),
        listrow('Sponsorship ending — take-over required', grey('Always On'), static=True),
        listrow('Security incidents affecting your data', grey('Always On'), static=True))
   + note('Critical security and billing alerts are always sent — the law requires it, and they protect you.', 8)),

 entry('a11y','Accessibility','Default · standard contrast',
   pickrow(picker('setTextSize','Default','Text Size',['Default','Large','Extra Large'],160))
   + rows(toggle('High contrast', False, 'ac-contrast'), toggle('Screen reader mode', False, 'ac-reader'))
),

 entry('ai','AI Preferences','Warm · Balanced',
   pickrow(picker('setAiToneValue','Warm','Tone',['Warm','Neutral','Formal'],160), picker('setAiProValue','Balanced','Proactivity',['Passive','Balanced','Active'],160))
   + rows(toggle2('Personal suggestions','AI reads your general plan data to tailor them', False, 'ai-perm'),
          toggle2('Health information','Explicit consent — never read without it', False, 'ai-health'),
          toggle2('Tasks &amp; reminders','AI may propose them — you approve every one', False, 'ai-tasks'))
   + note('Everything here is off until you switch it on. Health information needs your explicit consent and is never read without it. Every change is recorded in your Consent History.', 8), subid='setAiSub'),

])

# ═════════ CARD 1B — LANGUAGE & DOCUMENTS (platform-level, own card:
# Violetka 2026-07-07 "не ми харесва че скри настройките за език") ═════════
c_lang = ('<p class="section-desc">How the platform looks and speaks — and the language the law expects your documents in.</p>\n'
 + '<div style="padding: 0 70px;">'
 + pickrow(picker('setLangValue','English','Platform Language',['English','Български','Deutsch','Français']),
           picker('setDocLangValue','Auto — matches jurisdiction','Document Language',['Auto — matches jurisdiction','English','Български','Deutsch','Français'],240))
 + note('Two different choices. <b style="font-weight:600;">Platform Language</b> is every menu, button and message you see. <b style="font-weight:600;">Document Language</b> is what your legal templates are written in — the language your executors, notaries and authorities will read. Auto follows your legal jurisdiction, so documents stay enforceable.')
 + '<div id="setDocLangWarn" style="display:none;margin-top:10px;">' + advisor('Your documents would be in a <b style="font-weight:600;">different language than your jurisdiction&rsquo;s official one</b>. They may need a certified translation to be legally enforceable.','Use Auto','setDocLangAuto()') + '</div>'
 + pickrow(picker('setThemeValue','Auto — matches system','Appearance',['Auto — matches system','Light','Dark'],220),
           picker('setRegionValue','Auto — matches jurisdiction','Date &amp; Number Format',['Auto — matches jurisdiction','European (1 234,56 · 17.04.2027)','US (1,234.56 · 04/17/2027)','ISO (1234.56 · 2027-04-17)'],240))
 + note('Appearance follows your device by default. Formats decide how dates and amounts read everywhere — documents included.')
 + '</div>')

# ═════════ CARD 6 — SUPPORT ═════════
c6 = '<p class="section-desc">Answers, help and professional services. Premium plans get priority.</p>\n' + '\n'.join([

 entry('help','Help Center','FAQs &amp; guides',
   inputf('setFaqSearch','Search articles…','Search the knowledge base','text','setFaqFilter(this.value)')
   + '<div id="setFaqList" style="margin-top:8px;">'
   + listrow('<span data-faq="how does my plan activate after death executor dead man switch">How does my plan activate after death?</span>', action('Read',"setStub('Help Center','Executor activation and the Inactivity Check-In — verification steps, timelines and what your beneficiaries see.','Open')"))
   + listrow('<span data-faq="who can see my vault access privacy sharing">Who can see my Vault, and when?</span>', action('Read',"setStub('Help Center','Vault access rules — what stays private, what you can share, and what opens after verified activation.','Open Article')"))
   + listrow('<span data-faq="family plans seats pricing members split">How do Family plans and seats work?</span>', action('Read',"setStub('Help Center','Family plans — base price, per-seat pricing, adding and removing members, and what happens on a family split.','Open Article')"))
   + listrow('<span data-faq="take over payment sponsorship company coverage ends">What happens when my sponsorship ends?</span>', action('Read',"setStub('Help Center','Sponsorship ending — advance notice, the Take Over flow, and what happens if you don’t take over.','Open Article')"))
   + '</div>'),

 entry('mail','Support Tickets','Submit &amp; track',
   inputf('setTicketSubject','Short summary of the issue','Subject')
   + inputf('setTicketDesc','What happened, and what did you expect?','Description')
   + pickrow(picker('setTicketPriority','Normal','Priority',['Low','Normal','High'],140))
   + savebtn('setTicketSubmit()','Submit Ticket')
   + '<div class="ee-field" style="margin-top:14px;padding:0 20px;"><div class="data-label" style="margin:0 0 6px;">Your tickets</div></div>'
   + '<div id="setTicketList"><div class="ap-empty">No open tickets. We answer within one business day.</div></div>'),

 entry('ai','Ask &amp; Give Feedback','Assistant · Share your thoughts',
   savebtn("document.getElementById('col4AiInput') && document.getElementById('col4AiInput').focus()",'Open Chat')
   + pickrow(picker('setNpsValue','9','How likely are you to recommend PlanAfter? (0–10)',['0','1','2','3','4','5','6','7','8','9','10'],110))
   + inputf('setNpsComment','What should we improve?','Comments (optional)')
   + savebtn('setNpsSend()','Send Feedback')),

 entry('scale','Professional Services','Book a lawyer or partner service',
   rows(listrow('<b style="font-weight:600;">Legal Help</b> — book a lawyer or partner service', action('Open',"navigateTo('marketplace')")))
   + note('Premium plans receive priority support with guaranteed response times.', 8)),
])

# ═════════ CARD 7 — LEGAL & COMPLIANCE ═════════
c7 = '<p class="section-desc">Our policies, your consents, and every change on record.</p>\n' + '\n'.join([

 entry('doc','Policies','Terms · Privacy · Cookies',
   rows(listrow('<b style="font-weight:600;">Terms of Service</b> — v2.1, March 2026 · changelog', action('Open',"setStub('Terms of Service','The full Terms of Service with a changelog of every revision.','Open')")),
        listrow('<b style="font-weight:600;">Privacy Policy</b> — how we collect, use and protect data', action('Open',"setStub('Privacy Policy','The full Privacy Policy, including data retention and your GDPR rights.','Open')")),
        listrow('<b style="font-weight:600;">Cookie Policy</b> — what we store and why', action('Open',"setStub('Cookie Policy','The Cookie Policy and your consent choices.','Open')")),
        listrow('<b style="font-weight:600;">Subprocessors</b> — every vetted vendor listed', action('Open',"setStub('Subprocessors','The up-to-date list of vendors we work with, what they process and where they are located.','Open')")),
        listrow('<b style="font-weight:600;">Data Protection Officer</b> — answers within 30 days', action('Contact',"setStub('Data Protection Officer','Write to dpo@planafter.co about anything concerning your personal data. We answer within 30 days.','Send')")),
        listrow('<b style="font-weight:600;">Data Retention Schedule</b> — what we keep, for how long', action('Open','setGoYourData()')),
        listrow('<b style="font-weight:600;">File a complaint</b> — your supervisory authority', action('Open',"setStub('File a Complaint','You can complain to the Commission for Personal Data Protection (Bulgaria) or the data protection authority in your own country. We list the right one for your jurisdiction.','Open')")))),

 entry('shield','GDPR Rights Portal','Access · Export · Restrict · Object · Delete',
   rows(listrow('<b style="font-weight:600;">Access my data</b> — full report: what, why, who receives it', action('Request',"setStub('Access Report (Art. 15)','A full report: what we hold, the purposes, every recipient, retention periods and transfer safeguards. Status: Received → In review → Completed, within 30 days.','Request Report')")),
        listrow('<b style="font-weight:600;">Export My Data</b> — one home: Your Data', action('Open','setGoYourData()')),
        listrow('<b style="font-weight:600;">Rectify my data</b> — fix anything that is wrong', action('Open',"navigateTo('profile')")),
        listrow('<b style="font-weight:600;">Object to processing</b> — say no to specific uses', action('Request',"setStub('Object (Art. 21)','Tell us which processing you object to. We stop unless a stronger legitimate ground exists — and we answer within 30 days.','Send Objection')")),
        listrow('<b style="font-weight:600;">Restrict processing</b> — pause use of your data while you contest accuracy or object', action('Request',"setStub('Restrict Processing','Pauses the use of your data while you contest its accuracy or object to how it is used. A standalone right — we confirm within 30 days.','Request')")),
        listrow('<b style="font-weight:600;">Delete Account</b> — one home: Your Data', action('Open','setGoYourData()',red=True)))
   + note('Exercise your data rights directly from your account. Every request is confirmed, tracked and recorded.', 8)),

 entry('check','Consent History','3 records',
   viewrow('Terms of Service v2.1','Accepted · March 12, 2026','')
   + viewrow('Privacy Policy','Accepted · March 12, 2026','')
   + viewrow('Cookie preferences — essential only','Accepted · March 12, 2026','')
   + savebtn("setStub('Consent Record','A binding record of what you consented to and when — downloads as PDF.','Download')",'Download')),

 entry('eye','Audit Log','Last: June 2',
   viewrow('Password changed','June 2, 2026','')
   + viewrow('Family seat added — Emma Johnson','May 12, 2026','')
   + viewrow('Two-factor authentication enabled','March 12, 2026','')
   + viewrow('Account created &amp; policies accepted','March 12, 2026','')
   + savebtn("setStub('Audit Log','The complete timeline of account actions — exportable as CSV.','Download')",'Export CSV')),
])

# ═════════ CARD 8 — LOG OUT ═════════
c8 = '<p class="section-desc">Your plan stays exactly as you left it.</p>\n' + '\n'.join([
 '<div style="margin:4px 0 8px;">'
 + listrow('<b style="font-weight:600;">Log Out This Device</b> — ends your current session', action('Log Out','setLogout(false)'))
 + listrow('<b style="font-weight:600;">Log Out All Devices</b> — ends every active session everywhere', action('Log Out All','setLogout(true)'))
 + '</div>',
])

cards = '\n\n'.join([
 card('settingsAccountCard','Account &amp; Profile Verification','Login and identity', c1),
 card('settingsLanguageCard','Platform','<span id="setLangSub">English · Documents: Auto (Deutsch) · Light</span>', c_lang),
 card('settingsSecurityCard','Security','2FA, devices and recovery', c2),
 card('settingsLegacyCard','Legacy Mode Activation &amp; Roles','How your plan activates, and who carries it forward', c3),
 card('settingsBillingCard','Subscription &amp; Billing','Plan, payments and gifts', c4),
 card('settingsPrefsCard','Preferences &amp; Communication','Notifications, AI and privacy', c5),
 card('settingsSupportCard','Support','Answers, tickets and services', c6),
 card('settingsLegalCard','Legal &amp; Compliance','Policies, consents and audit trail', c7),
 card('settingsLogoutCard','Log Out','End your session securely', c8),
])

health_card = ('<div class="vault-header" id="setPlanHealth" style="margin-bottom:10px;">'
 '<div class="ah-strength">'
 '<div class="ah-str-top"><span class="ah-str-title">Account Health</span>'
 '<span class="ah-str-score"><span id="ahStatus" style="color:#61C553;">Strong</span><span id="ahScore">82%</span></span></div>'
 '<div class="ah-steps" id="ahSteps"></div>'
 '<div class="ah-str-note" id="ahNote">Family Essential · 4 of 6 areas in good shape</div>'
 '</div>'
 '<div class="ah-next" id="ahNext"></div>'
 '</div>')

search_box = ('<div class="set-search-wrap" style="position:relative;width:420px;margin:0 auto 10px;">'
 '<div class="docs-search-pill set-search-pill">'
 '<img class="docs-search-icon" src="img/search.svg" alt="" width="20" height="20">'
 '<input class="docs-search-input" type="text" id="setMenuSearch" placeholder="Search…" oninput="setMenuFilter(this.value)">'
 '</div></div>')

main_block = '<main class="page active" id="page-settings">\n\n' + health_card + '\n\n' + search_box + '\n\n' + cards + '\n\n            </main>'

p='settings.html'
s=open(p).read()
s2=re.sub(r'<main class="page active" id="page-settings">.*?</main>', lambda m: main_block, s, count=1, flags=re.S)
assert s2 != s
open(p,'w').write(s2)
print("MAIN v5 WRITTEN, size:", len(s2))
