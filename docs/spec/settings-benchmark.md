# Settings — World-Class Benchmark & Gap Analysis (2026-07-03)

Пълен walkthrough на 8-те карти / 36 ентрита срещу практиките на световните лидери: **Apple (iOS Settings / Apple ID), Google Account, Stripe, Notion, Revolut/Monzo, 1Password (Watchtower), Slack**. За всяка препоръка: кой го прави, защо работи, какво правим ние.

---

## 1. Какво лидерите правят еднакво (и къде сме ние)

| Практика | Кой | Защо работи | Ние |
|---|---|---|---|
| **Identity header** най-горе — avatar + име + статус + plan chip | Apple ID (първата клетка в Settings), Google Account | Настройките започват от "кой съм" — контекст + доверие + 1-tap към профила | ❌ ЛИПСВА — greeting "Settings" е само текст |
| **Търсене в настройките** | Apple, Google, Notion | При 30+ опции recall бие navigation; хората не помнят таксономии | ❌ ЛИПСВА (имаме 36 ентрита) |
| **Стойността видима преди отваряне** (icon + label + current value + chevron) | Apple (всеки ред), Google | Сканираш състоянието без да влизаш; редът е и статус | ✅ ИМАМЕ (entry subs, цветни статуси) |
| **Security checkup / health score** | Google Security Checkup, 1Password Watchtower, Monzo | Хората не мислят в контроли, мислят "добре ли съм?"; чеклистът движи adoption на 2FA/recovery | 🟡 ЧАСТИЧНО (една AI advisor лента) — трябва Plan Health карта |
| **Плащанията като визуална карта, не списък** | Revolut (plan card), Apple One | Планът е притежание — визуалният предмет носи стойността | 🟡 ЧАСТИЧНО (ee-pad + цветни ленти в flows ✓, но Current Plan expand е текстов) |
| **Деструктивното изолирано най-долу, червено** | Apple (Sign Out последен), всички | Пространствена безопасност — мускулната памет не стига дотам случайно | ✅ ИМАМЕ (Cancel/Delete последни редове; Log Out последна карта) |
| **Max 2 нива + flows в екрани** | всички | Настройка ≠ пътешествие; дълбочината убива откриваемостта | ✅ ИМАМЕ (карта→ентри→контроли; wizards) |
| **Copy: полза, не механизъм** | Apple ("Find where your stuff is"), Monzo | Никой не купува "TOTP", купуват "никой друг не влиза" | ✅ до голяма степен; няколко жаргона остават |
| **Проактивни препоръки в контекст** | Google (жълти карти), 1Password | Настройките са и съветник, не архив | 🟡 една лента; може повече states |

## 2. Ред на картите — вердикт: ПРАВИЛЕН, с 1 забележка

Account → Security → Legacy → Billing → Preferences → Support → Legal → Log Out съвпада с Apple/Google логиката (identity → protection → domain-specific → money → comms → help → legal → exit). **Legacy на #3 е нашето продуктово ЗАЩО** — правилно е над парите (Apple слага iCloud високо по същата причина: това Е продуктът).

Забележка: за **Sponsored/Grace** акаунти Billing е най-честият вход — решено е коректно не с преместване, а със статуса в затворения sub ("Payment Failed · grace until…") + банера. Лидерски подход (Monzo показва проблемни статуси като banner, не пренарежда менюто).

## 3. Walkthrough по карти — конкретните находки

### Card 1 — Account & Profile Verification
- **Ред вътре:** Language стои преди Contact/Identity. Apple/Google групират sign-in неща заедно. → **Preporъчан ред: Profile → Contact → Identity Verification → Password → Language → Your Data** (езикът е настройка, не идентичност; остава в картата само заради document language/jurisdiction връзката).
- **"Data & Account"** е неясен етикет (какво е "account" тук?). Google казва "Data & privacy", Apple — "Sign-In & Security". → **"Your Data"** (export + delete живеят там; delete-ът Е за данните).
- Identity Verification с червено "Not Verified" + причина-полза ("активира automated death verification") — това е лидерско ниво copy ✅.

### Card 2 — Security
- Съдържанието покрива Google Security checkup списъка 1:1 (2FA, sessions, recovery, alerts) ✅.
- **Иконата на "Security Notifications & Logs" е същата камбана като Notifications** в Preferences → объркващо при сканиране. Лидерите държат 1 икона = 1 значение. → сменя се (напр. documented-alert икона).
- AI Advisor лентата е Google-pattern ✅, но показва винаги един и същ съвет → трябва да е **state-driven** (няма 2FA → 2FA съвет; няма recovery → recovery съвет; всичко ✓ → зелено "You're fully protected", както 1Password Watchtower показва и успеха).

### Card 3 — Legacy Mode Activation & Roles
- Радио + per-method конфигурация е правилният pattern (Apple: избора променя формата под него).
- **Заглавието е системен жаргон.** Потребителят не знае какво е "Legacy Mode". Платформата вече има човешкия лексикон: **"When I'm Gone"** (Body & Health). → предложение: карта "Legacy Mode" остава като продуктов термин (спекът го изисква), но субтитлата да води: "What happens when you're gone — and who carries it forward" вместо "Activation, roles and access".
- Липсва **"Preview as Executor"** (вече в спека като XD идея) — това е нашият еквивалент на Google "check what others see". Диференциатор.

### Card 4 — Subscription & Billing
- State-driven + demo switcher е НАД индустриалния стандарт за прототип ✅.
- **Current Plan expand-ът е текстов** — Revolut/Apple One показват плана като цветна мини-карта. Имаме готовия език: plan-strip лентата. → В expand-а на Current Plan: малка плоска цветна карта (като Order Summary band-а) вместо само ee-pad текст.
- "Referrals & Credits" при €0 credit е шум за повечето — Monzo го държи под "Rewards" ниско ✅ вече е предпоследно.
- Seat stepper на Family ✅ (Notion прави същото със seats).

### Card 5 — Preferences & Communication
- "Billing & Renewal Notices (Always On)" като отделно read-only ентри е ЧЕСТНО и лидерско (Apple показва недеактивируемите неща сиви, не ги крие) ✅.
- **"Accessibility"** е тук, а Language е в Account — Apple ги държи заедно. Приемливо при нашата аргументация (document language = правен избор), но в субтитлата на Accessibility вече сочим Language ✅.

### Card 6 — Support
- **"Chatbot & Feedback"** — никой лидер не казва "chatbot" на потребителя. → **"Ask & Give Feedback"** или просто вкарай чата в Help Center ентрито.
- **"Premium Support & Legal Help"** смесва upsell с помощ — Apple никога не продава в Support. → раздели: Legal Help си е услуга (Marketplace); Premium SLA да е един ред в Support Tickets ("Premium plans get priority — Upgrade").
- Ticket форма + жив tracker ✅ (Stripe-ниво за прототип).

### Card 7 — Legal & Compliance
- Consent History + Audit Log видими за ПОТРЕБИТЕЛЯ е нещо, което почти никой B2C лидер не дава (Stripe го дава на бизнеси) — за продукт на доверието това е **диференциатор**. Задръж. ✅
- GDPR портал → сочи към Your Data за деструктивното ✅ (един дом на изтриването).

### Card 8 — Log Out
- Като карта с 2 ентрита е малко тежко (Apple: един червен ред), но канонът ни е карти — консистентността печели. Остава.

## 4. Какво ЛИПСВА (приоритизирано)

| # | Липса | Лидер-референция | Усилие |
|---|---|---|---|
| P1 | **Settings search** — филтър на ентритата на живо (имаме pattern-а от roster/FAQ филтрите) | Apple/Google/Notion | S |
| P2 | **Identity header strip** над картите: avatar + Sarah Johnson + ● Not Verified + "Individual Essential · Sponsored" chip → клик = профил | Apple ID | S |
| P3 | **Plan Health карта** в дясната колона (заменя генеричния progress на тази страница): score + чеклист (2FA ✓ / Verified ✗ / Recovery ✓ / Legacy configured ✓) с действия | Google Checkup, 1Password Watchtower | M (XD) |
| P4 | **State-driven AI Advisor** (съветът следва реалните дупки; зелено състояние при всичко ✓) | Watchtower | S |
| P5 | Copy пас: "Your Data", "Ask & Give Feedback", split Premium/Legal, Legacy субтитла, икони дедупликация | Apple copy стандарт | S |
| P6 | Current Plan като цветна мини-карта в expand-а | Revolut | S |
| P7 | "Preview as Executor" | Google "check what others see" | L (XD) |

## 5. Защо това е правилната посока (принципът зад лидерите)
Всички изброени продукти третират Settings не като склад за опции, а като **отговор на тревога**: "Добре ли съм? Кой има достъп? Колко плащам? Какво става, ако…". Всеки ред, който показва статус, спестява едно отваряне; всеки checkup, който казва "готов си", продава доверие — а доверието е продуктът на PlanAfter повече, отколкото на всеки от тях.
