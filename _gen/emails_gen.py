# -*- coding: utf-8 -*-
# PlanAfter transactional e-mails — run from PlanAfter-Prototype root:
#   python3 _gen/emails_gen.py
# Preview = the e-mail AS SEEN IN THE INBOX: a mail-client frame (From/Subject/To)
# around a 600px EMAIL-SAFE body. Email rules: no blur, no hover, no fixed bg —
# the PlanAfter shell comes in legitimately: cloud HERO IMAGE with the logo pill
# inside the mail, solid white body, Source Serif headings (Georgia fallback),
# flat plan bands, ee-pad code boxes, STATIC canonical arrow-button composition.
import re

src = open('settings.html').read()
m = re.search(r'<div class="logo-pill"[^>]*>(.*?)</div>\s*</div>\s*</div>\s*<div class="header-spacer">', src, re.S)
logo_inner = (m.group(1) if m else '').replace('id="logo-grad"', 'id="logo-grad-em"').replace('url(#logo-grad)', 'url(#logo-grad-em)')

LOGO_D = re.search(r'\sd="(M[^"]+)"', open('img/PlanAfter logo.svg').read()).group(1)
SYMBOL = ('<svg viewBox="0 0 29 20" width="24" height="17" style="display:block;">'
          '<path fill="#FFF" d="' + LOGO_D + '" transform="translate(575 491)"/></svg>')

ARROW = '<svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l7 7-7 7"/></svg>'

CSS = '''
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', Arial, sans-serif; background: #E9EBEE; min-height: 100vh; }
    /* ── Mail-client preview frame (NOT part of the e-mail) ── */
    .mc-window { max-width: 760px; margin: 36px auto 60px; background: #FFF; border-radius: 14px;
        box-shadow: 0 12px 40px rgba(0,0,0,0.12); overflow: hidden; }
    .mc-bar { display: flex; align-items: center; gap: 7px; padding: 12px 16px; background: #F5F5F7; border-bottom: 1px solid #E4E5E9; }
    .mc-dot { width: 11px; height: 11px; border-radius: 50%; }
    .mc-head { padding: 18px 28px 14px; border-bottom: 1px solid #EEEFF2; }
    .mc-subject { font: 600 17px/23px 'Inter', Arial, sans-serif; color: #111; }
    .mc-fromrow { display: flex; align-items: center; gap: 12px; margin-top: 12px; }
    .mc-avatar { width: 40px; height: 40px; border-radius: 50%; background: #000; color: #FFF;
        display: flex; align-items: center; justify-content: center; font: 600 16px/1 'Inter', Arial, sans-serif; }
    .mc-from { font: 600 13px/18px 'Inter', Arial, sans-serif; color: #111; }
    .mc-from span { font-weight: 400; color: #83868C; }
    .mc-to { font: 400 12px/16px 'Inter', Arial, sans-serif; color: #83868C; }
    .mc-date { margin-left: auto; font: 400 12px/16px 'Inter', Arial, sans-serif; color: #83868C; }
    .mc-bodyarea { background: #F2F3F5; padding: 28px 20px 36px; }
    /* ── The e-mail itself (600px, email-safe) ── */
    .em { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 24px; overflow: hidden;
        box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
    .em-hero { position: relative; height: 150px;
        background: url('../img/onboarding/OnBoarding%20Background%20image.png') center 35% / cover no-repeat; }
    .em-hero-pill { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%);
        width: 215px; height: 60px; background: rgba(255,255,255,0.75); border-radius: 30px;
        box-shadow: 0px 10px 20px rgba(0,0,0,0.10); display: flex; align-items: center; justify-content: center; }
    .em-hero-pill svg { position: absolute; }
    .em-content { padding: 36px 48px 34px; }
    .em-h1 { font: 600 25px/32px 'Source Serif 4', Georgia, serif; color: #000; }
    .em-p { font: 400 15px/24px 'Inter', Arial, sans-serif; color: #26282C; margin-top: 16px; }
    .em-p b { font-weight: 600; }
    .em-band { border-radius: 0; padding: 16px 24px; text-align: center; color: #FFF; margin: 24px -48px 0; }
    .em-band-name { font: 600 19px/24px 'Inter', Arial, sans-serif; }
    .em-band-sub { font: 400 13px/17px 'Inter', Arial, sans-serif; opacity: 0.85; margin-top: 3px; }
    .em-pad { border: 1px solid rgba(0,0,0,0.16); border-radius: 18px; padding: 18px; text-align: center; margin-top: 24px; }
    .em-pad-val { font: 600 22px/28px 'Inter', Arial, sans-serif; color: #000; letter-spacing: 0.12em; }
    .em-pad-lbl { font: 400 12px/15px 'Inter', Arial, sans-serif; color: #85888E; margin-top: 8px; text-align: center; }
    .em-inv { border-top: 1px solid #ECEDEF; border-bottom: 1px solid #ECEDEF; margin-top: 24px; padding: 12px 0; }
    .em-inv-row { display: flex; justify-content: space-between; font: 400 14px/26px 'Inter', Arial, sans-serif; color: #26282C; }
    .em-inv-row span:first-child { color: #85888E; }
    .em-inv-row.total { font: 600 18px/30px 'Inter', Arial, sans-serif; }
    .em-inv-row.total span:first-child { color: #000; }
    /* Static canonical arrow-button composition (email-safe: no hover) */
    .em-cta-wrap { display: flex; justify-content: flex-end; align-items: center; margin-top: 28px; }
    .em-cta-label { font: 400 16px/24px 'Inter', Arial, sans-serif; color: #000; }
    .em-cta-dash { width: 10px; height: 1.5px; background: #000; margin: 0 10px; }
    .em-cta-circle { width: 60px; height: 60px; border-radius: 50%; border: 1px solid #000;
        display: flex; align-items: center; justify-content: center; }
    .em-note { font: 400 12px/16px 'Inter', Arial, sans-serif; color: #85888E; text-align: right; margin-top: 10px; }
    .em-footer { border-top: 1px solid #EEEFF2; padding: 20px 48px 26px; text-align: center;
        font: 400 11px/16px 'Inter', Arial, sans-serif; color: #9CA0A6; }
    .em-footer a { color: #9CA0A6; }
    @media (max-width: 640px) { .em-content { padding: 28px 22px 26px; } .em-footer { padding: 18px 22px 22px; } .mc-head { padding: 14px 18px 12px; } .em-band { margin: 24px -22px 0; } }
'''

def page(fname, subject, to, date, h1, blocks, cta_label, cta_note):
    html = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s — PlanAfter e-mail</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Source+Serif+4:wght@400;500;600&display=swap" rel="stylesheet">
<style>%s</style></head>
<body>
<div class="mc-window">
  <div class="mc-bar"><span class="mc-dot" style="background:#FF5F57;"></span><span class="mc-dot" style="background:#FEBC2E;"></span><span class="mc-dot" style="background:#28C840;"></span></div>
  <div class="mc-head">
    <div class="mc-subject">%s</div>
    <div class="mc-fromrow">
      <div class="mc-avatar">@@SYM@@</div>
      <div><div class="mc-from">PlanAfter <span>&lt;hello@planafter.co&gt;</span></div>
      <div class="mc-to">to %s</div></div>
      <div class="mc-date">%s</div>
    </div>
  </div>
  <div class="mc-bodyarea">
    <div class="em">
      <div class="em-hero"><div class="em-hero-pill">%s</div></div>
      <div class="em-content">
        <h1 class="em-h1">%s</h1>
        %s
        <div class="em-cta-wrap"><span class="em-cta-label">%s</span><span class="em-cta-dash"></span><span class="em-cta-circle">%s</span></div>
        <div class="em-note">%s</div>
      </div>
      <div class="em-footer">You are receiving this because of activity connected to a PlanAfter plan.<br>
      PlanAfter — the clear line through unclear times.<br>
      <a href="#">Terms</a> &nbsp;·&nbsp; <a href="#">Privacy</a> &nbsp;·&nbsp; <a href="#">Notification settings</a></div>
    </div>
  </div>
</div>
</body></html>''' % (subject, CSS, subject, to, date, logo_inner, h1, blocks, cta_label, ARROW, cta_note)
    html = html.replace('@@SYM@@', SYMBOL)
    open('emails/%s' % fname, 'w').write(html)
    return (fname, subject, to)

def band(color, name, sub):
    return '<div class="em-band" style="background:%s;"><div class="em-band-name">%s</div><div class="em-band-sub">%s</div></div>' % (color, name, sub)
def p(t): return '<p class="em-p">%s</p>' % t
def code(lbl, val):
    return '<div class="em-pad"><div class="em-pad-val">%s</div></div><div class="em-pad-lbl">%s</div>' % (val, lbl)
def invoice(rows):
    out = ''.join('<div class="em-inv-row%s"><span>%s</span><span>%s</span></div>' % (' total' if i == len(rows)-1 else '', a, b) for i, (a, b) in enumerate(rows))
    return '<div class="em-inv">%s</div>' % out

made = []
made.append(page('gift-received.html', 'Sarah gave you PlanAfter', 'robert.smith@email.com', 'Jul 4, 2026, 10:12',
 'Sarah gave you a year of clarity.',
 band('#61C553','Individual Essential','A gift from Sarah Johnson · 1 year')
 + p('Sarah Johnson is giving you <b>PlanAfter Individual Essential</b> for one year — a private, secure place to organize what matters and protect the people you love.')
 + p('The gift is already paid. You pay nothing while it is active, and you decide what happens when it ends.')
 + p('It waits for you for 30 days.'),
 'Accept the Gift', 'No card required. Your data stays yours, always.'))

made.append(page('family-invite.html', 'Sarah added you to the family space', 'emma.johnson@email.com', 'Jul 4, 2026, 10:12',
 'You have a seat at the table.',
 band('#FF9500','Family Essential','The Johnson family space')
 + p('Sarah Johnson added you to the family space on PlanAfter. You get a <b>full account of your own</b> — private by default, connected where it counts: the shared family layer, the family tree and story.')
 + p('Your seat is covered by Sarah. Use the code below when you sign up, or simply accept from this e-mail.')
 + code('Your Family Code','FAM-7K2P-9Q'),
 'Join the Family Space', 'Your personal records stay private — you choose what the family sees.'))

made.append(page('takeover-confirmed.html', 'Your plan is now yours', 'sarah.johnson@email.com', 'Jul 4, 2026, 10:14',
 'The plan is in your hands.',
 band('#61C553','Individual Essential','Annual billing — paid by you')
 + p('Your take-over is complete. Allianz Insurance stopped covering your plan today, and nothing else changed — every record, document and person is exactly where you left it.')
 + invoice([('Individual Essential — 12 months','€100.00'),('VAT (20%)','€20.00'),('Total — Visa •••• 4242','€120.00')]),
 'Open Your Plan', 'A PDF copy of this invoice is available in Billing History.'))

made.append(page('payment-failed.html', 'We could not take your payment', 'sarah.johnson@email.com', 'Jul 4, 2026, 06:00',
 'A small thing to fix.',
 band('#FF2C55','Individual Essential','Payment failed — grace period active')
 + p('We tried to renew your plan, but your card <b>Visa •••• 4242</b> was declined.')
 + p('Nothing is lost and nothing is locked yet. Your plan stays fully active during the grace period — <b>until July 10, 2026</b>. After that it moves to read-only until the payment is settled.')
 + p('It usually takes a minute to fix.'),
 'Update Payment Method', 'Your records and documents are safe either way — read-only never deletes anything.'))

made.append(page('role-invite.html', 'Sarah asked you to be her Executor', 'emily.white@email.com', 'Jul 4, 2026, 09:31',
 'Sarah trusts you with what matters most.',
 band('#007AFF','Executor','A role in Sarah Johnson’s plan')
 + p('Sarah Johnson asked you to be the <b>Executor</b> of her PlanAfter plan — the person who helps carry her wishes forward when she no longer can.')
 + p('Accepting is free and creates your own secure account. You will see only what Sarah decides to share, when she decides it opens. Before you can act on the plan, we will verify your identity — that protects both of you.')
 + p('You can also decline — Sarah will be notified either way.'),
 'See the Invitation', 'Free account · no payment details · you can step back at any time.'))

made.append(page('sponsorship-ending.html', 'Your Allianz coverage ends on April 17', 'sarah.johnson@email.com', 'Mar 3, 2027, 08:00',
 'Your coverage is coming to an end.',
 band('#007AFF','Individual Essential','Covered by Allianz Insurance — 45 days left')
 + p('Allianz Insurance has covered your PlanAfter plan until now. That coverage ends on <b>April 17, 2027</b>.')
 + p('Taking over is a two-minute step: choose your plan, add a payment method, done. Everything you have built — records, documents, people, wishes — stays exactly as it is.')
 + p('If you do nothing, your plan moves to a free, read-only account after a grace period. Nothing is ever deleted.'),
 'Take Over Your Plan', 'We will remind you again 1 day before the change.'))

# Gallery — inbox list style (like a mail client message list)
rows = ''.join(('<a href="%s" style="display:flex;align-items:center;gap:14px;background:#FFF;padding:16px 22px;text-decoration:none;border-bottom:1px solid #EEEFF2;">'
    '<span style="width:40px;height:40px;border-radius:50%%;background:#000;color:#FFF;display:inline-flex;align-items:center;justify-content:center;font:600 16px/1 Inter,Arial,sans-serif;flex-shrink:0;">@@SYM@@</span>'
    '<span style="flex:1;min-width:0;"><span style="display:block;font:600 14px/19px Inter,Arial,sans-serif;color:#111;">PlanAfter</span>'
    '<span style="display:block;font:400 13px/18px Inter,Arial,sans-serif;color:#26282C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">%s</span>'
    '<span style="display:block;font:400 12px/16px Inter,Arial,sans-serif;color:#85888E;">to %s</span></span>'
    '<span style="font:400 12px/16px Inter,Arial,sans-serif;color:#85888E;white-space:nowrap;">Jul 4</span></a>') % (f, sub, to) for f, sub, to in made)
index_html = ('''<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Transactional E-mails — PlanAfter</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Source+Serif+4:wght@600&display=swap" rel="stylesheet">
<style>* { margin:0; padding:0; box-sizing:border-box; } body { font-family:'Inter',Arial,sans-serif; background:#E9EBEE; }</style>
</head><body>
<div style="max-width:760px;margin:36px auto 60px;background:#FFF;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,0.12);overflow:hidden;">
  <div style="display:flex;align-items:center;gap:7px;padding:12px 16px;background:#F5F5F7;border-bottom:1px solid #E4E5E9;">
    <span style="width:11px;height:11px;border-radius:50%%;background:#FF5F57;"></span><span style="width:11px;height:11px;border-radius:50%%;background:#FEBC2E;"></span><span style="width:11px;height:11px;border-radius:50%%;background:#28C840;"></span>
    <span style="margin-left:10px;font:600 13px/18px Inter,Arial,sans-serif;color:#26282C;">Inbox — Transactional E-mails</span>
  </div>
  %s
</div>
</body></html>''' % rows).replace('@@SYM@@', SYMBOL)
open('emails/index.html','w').write(index_html)
print("EMAILS (inbox style):", len(made), "+ index")
