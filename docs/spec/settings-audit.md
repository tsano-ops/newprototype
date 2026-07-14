# Settings — Verification Audit (2026-07-03)

**Как проверяваме, че Settings е логичен, лесен, пълен и в дизайна.** Четири разреза, изпълнени срещу живия прототип (`settings.html`, двете копия).

---

## 1. Дизайн конформитет — програмна проверка (изпълнена на живо)

| Заключена стойност | Канон | Измерено | Статус |
|---|---|---|---|
| Card title | 600 20/24 Inter | 600 20/24 Inter | ✅ |
| Collapsed card (mobile) | 111px uniform | 8×111 (113 c бордер) | ✅ |
| Entry row height | 100px | 100px | ✅ |
| Entry icon | 60×60 @100 desktop / @40 mobile | 60@100 / 60@40 | ✅ |
| Entry title / sub | 600 16/20 · 12/15 | съвпада | ✅ |
| Sponsored цвят | #007AFF (plan-strip) | rgb(0,122,255) | ✅ |
| ee-pad | radius 20, 1px rgba(0,0,0,.16), 600 16/24 | съвпада | ✅ |
| Glow Bar | 4px height | 4px | ✅ |
| Toggle ON | #61C553 | rgb(97,197,83) | ✅ |
| Dropdown pad | radius 25 + blur(10) | съвпада | ✅ |
| Arrow бутони | circle = label+30 (без застъпване) | ✅ вкл. Send Gift/Submit Ticket | ✅ |
| Console errors | 0 | 0 | ✅ |

Проверката е повторяема: eval скриптът е в сесийния транскрипт; при промяна се пуска пак.

## 2. Покритие на функционалностите — източник по източник

### EPICS v2 Epic 4 (Settings) — 6 под-епика
| Story | Изискване | В прототипа | Статус |
|---|---|---|---|
| 4.1.1 Account Information | profile fields synced, password change + success modal, email/phone verification | Card 1: mirror + Edit, pw edit + success popup, verified badges | ✅ (sync = SSOT link към профила) |
| 4.1.2 Identity Verification | KYC Evrotrust, статуси, retry | Card 1: method picker, Not Verified, Verify Now | ✅ повърхност / 🟡 KYC stepper = XD flow |
| 4.1.3 Security & Devices | sessions + revoke + notify, security questions, 2FA методи + recovery codes | Card 2: всичко | ✅ |
| 4.1.4 Notifications | channels, save, preview/test | Card 5: channels + frequency + Send Test | ✅ |
| 4.2.1 Plan Activation | DMS (30/90/120) ↔ Executor (KYC, certificate, registry), контакти преди активация, disclaimer | Card 3: radio + пълните конфигурации | ✅ повърхност / 🟡 upload flow = XD |
| 4.2.2 Trusted Contacts | roster + status + search/filter + resend + revoke all + per-contact prefs | Card 3: всичко; per-contact → record (SSOT) | ✅ |
| 4.3.1 Subscription & Billing | storage, payment source, take over, sponsored flows, gifts, методи + promo, invoices, failed payments | Card 4: всичко като повърхност | ✅ / 🟡 flow екрани = XD |
| 4.4.1 Privacy & Legal | policies + acceptance записи + AI permissions | Card 7 + Card 5 (AI) | ✅ |
| 4.5.1 Help & Support | FAQ+search, tickets, chatbot | Card 6: живо търсене, работеща форма, chat | ✅ |
| 4.5.2 Account Closure | workflow + disclaimer + notify contacts | Card 1: Delete с typed DELETE + consequence copy | ✅ |
| 4.6.1 Log Out | logout, all devices, inactivity timer | Card 8 + Card 2 (timer) | ✅ |

### Matrix журнита (Sheet 6) — "opens Settings → …"
Take Over ✅ · Hand Over ✅ · Join Family ✅ · Apply Promo ✅ · Upgrade/Downgrade ✅ · Add/Remove Family Member ✅ · Cancel Plan (верига + Delete Account Too?) ✅ · Delete Account ✅ — всички пътища съществуват и стигат до каноничен popup с копито от журнито.

### UX спек таблиците (полета)
Покрити: всички от 1.x, 2.x, 3.x, 4.x, 5.x, 6.x, 7.x включително eye reveal, strength meter, default payment radio, referral copy, NPS, GDPR портал, consent history, audit log.
Отложени за XD flows (не за повърхността): QR екран на Authenticator, реален upload на death certificate, card-entry форма, "Type DELETE" е ✅.

## 3. Логичност — защо е подредено така
Пълната аргументация е в `settings-menu-spec.md` §1: Identity≠Governance, една карта = един въпрос, 2 нива дълбочина, state-driven Billing (таблица състояние→действия), role-aware варианти. Всяко ентри показва **текущата стойност** в подзаглавието — потребителят вижда състоянието без да отваря.

## 4. Какво остава (честният списък)
1. **Flow екрани** — 🟢 частично ГОТОВО (2026-07-03): **Take Over Plan** и **Become a Plan Owner** са пълни 3-стъпкови wizards върху каноничния popup (Choose Plan с цените от матрицата → Payment Method → Confirm → state flip + sidebar plan-strip смяна + toast, точно по журнито "plan banners change"); **Add Family Member** е 2-стъпков (e-mail → confirm с новата цена → self→family преход). Остават за XD: Gift redemption (получателската страна), KYC stepper, Authenticator QR, Backup codes екран, Add Card форма.
2. ~~State switching~~ ✅ **ГОТОВО (2026-07-03):** Billing картата е state-driven — demo превключвател "Preview Account State" с 6-те състояния (Sponsored / Self-Paid / Family Payer / Grace / Free / Invited); всяко сменя Current Plan, видимите ентрита, Plan Management действията, Grace банера. Верифицирано програмно за всичките 6.
3. ~~Role-reduced меню~~ ✅ **ГОТОВО:** състояние Invited скрива Legacy Mode картата и оставя Become a Plan Owner + Join Family в Billing.
4. **i18n** — езикът се сменя визуално, без реален превод.
5. **Потвърждения от Violetka**: Notifications таксономията, Essential/Basic име, downgrade timing.

## 5. Процесът занапред (как оставаме сигурни)
- **Едно място за истината:** `settings-menu-spec.md` (IA + правила) + този одит (покритие). Промяна в спека → ред в одита.
- **Генераторът** (`_gen/settings_main_gen.py`) не позволява отклонение — страницата се генерира само от канонични помощници.
- **Дизайн проверката** е скрипт — пуска се след всяка промяна.
- **Твоят walkthrough:** мини 6-те журнита от матрицата като потребител на 8100 (desktop + телефон). Каквото "не се усеща" — то е следващата корекция.
