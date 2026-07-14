# Settings — Експертен одит на 5 роли (2026-07-04)

Петима специалисти (IA архитект · Billing/Monetization · Security/Trust · UX Writer · Privacy/GDPR) минаха независимо през ЦЕЛИЯ Settings (`_gen/settings_main_gen.py` v5 + спековете), с указание да НЕ повтарят `settings-benchmark.md`. Долу: общите нишки, всички находки по тежест, и планът.

**Обща оценка:** скелетът е над B2C стандарта (state-driven Billing, Consent History + Audit Log видими за потребителя, session списъкът, Always-On pattern-ът). Дупките са в **механиката на парите**, **правната валидност на consent модела**, и **сигурността на death-trigger-а** — трите неща, които правят PlanAfter различен.

---

## Общите нишки (какво казват няколко експерти едновременно)

| # | Нишка | Кой я вижда |
|---|---|---|
| A | **Едно действие = един дом.** Export/Delete живеят на 3 места с 3 етикета; два лога (Security Log + Audit Log); ролите се редактират и в Settings, и на record-а | IA №1, №4, №5 + Privacy структурната бележка |
| B | **State машината спира до Card 4.** Free/invited виждат Legacy картата editable; Gifting се показва в grace; €12/yr Legacy Mode сегментът НЯМА билинг изобщо | IA №2 + Billing №1 |
| C | **Death-trigger-ът е конфигурируем до опасност.** Grace "None" + собственикът НЕ е в notification списъка + няма "I'm alive" kill switch + DMS математиката се самопротиворечи | Security №1, №2 + Privacy №3 |
| D | **Парите са неми в решаващите моменти.** Никъде не пише следващата реална сума; gift без цена; cancel без последствия; seat add/remove без прорация | Billing №2–№7 |
| E | **Копи патърнът: системата говори за себе си.** "read-only mode", "lock features", "retention rules applied" — вместо какво остава безопасно | Copy (систематичният ред) |
| F | **Consent моделът е невалиден за Art. 9 данни.** Pre-ticked AI toggle върху health данни; няма DPO; порталът покрива 3 от 6 права | Privacy №1, №4, №5 |

---

## P1 — задължителни (13)

### IA / Структура
1. **Export/Delete — един дом.** Card 1 "Your Data" става единственият; GDPR порталът и Plan Management deep-link-ват там. Едно име навсякъде: "Export My Data" / "Delete Account". (Google Takeout модела; Nielsen #4.)
2. **State-видимост за Card 3 + 4 изцяло.** Free/invited → Legacy картата = заключен pad "Legacy Mode needs an active plan — Become a Plan Owner". Grace → скрий Gifting (и е неетично: не продаваме подарък на човек с провалено плащане).

### Billing / Пари
3. **`legacy` account state (€12/yr).** Изцяло липсващ платежен сегмент: band "Legacy Mode — €12/yr · renews [дата] · plan of [Owner]", Payment Methods + Billing History видими, "End Legacy Mode" с последствие. Картовите мрежи (Visa/MC 2022+) ИЗИСКВАТ достъпен път за отказ.
4. **Dunning с план:** "Next automatic retry: July 6" + "Use PayPal Instead" (вторият метод Е в системата!) + отговор на въпроса само за нас: *"Ако умра по време на grace — активира ли се планът за екзекютора?"* Една дефинирана политика, едно изречение. (Involuntary churn = 20–40% от целия churn — ProfitWell/Recurly.)
5. **"Next Charge" поле във всеки платен state:** "€150 on April 17, 2027 — IE €100 + 1 seat €50 · Visa •••• 4242". И да се реши прорационната политика (бележката казва "от следващия цикъл", а фактурата от May 12 е mid-cycle — противоречие).

### Security / Death-trigger
6. **Една часовникова логика за DMS:** check-in честота × пропуснати = тригер (изведи го: "Quarterly × 2 = преглед след ~6 месеца"); мин. 90 дни (Google IAM стандартът); Grace задължителен и за DMS пътя.
7. **Собственикът получава вето:** Grace "None" отпада (мин. 3 дни); ред №1 в notify списъка = "You — every channel, immediately" (Always-On стил); **"I'm alive — cancel activation"** kill switch, който замразява ролята на заявителя; запис в Audit Log. (Apple Digital Legacy: сертификат + ключ + ЧОВЕШКИ преглед, никога нулево забавяне.)
8. **2FA multi-method:** радиото става списък "Add another method"; SMS с етикет "Least secure — SIM-swap risk" (Princeton 2020: 39/50 успешни SIM-swap опита); security questions ОТПАДАТ (NIST SP 800-63B); passkey отделно от hardware key; изключване на 2FA само след password + втори фактор. (Microsoft: 99.9% от компрометираните акаунти са без MFA.)

### Privacy / GDPR
9. **AI consent-ът off по подразбиране + разделен:** "general plan data" / "health information" (Art. 9 explicit consent; pre-ticked = void по CJEU Planet49). Всяко превключване → ред в Consent History.
10. **Art. 14 за хората, които НЕ са се съгласили:** бележка в roster-а ("хората, които добавяш, биват уведомени и могат да възразят — дори без акаунт"); поканата = Art. 14 notice; публична "Data held about you" страница.
11. **"Your Data After Death" ентри в Card 3:** записана директива, jurisdiction-aware (BG чл. 25е: наследниците имат права; FR Art. 85: директивата е обвързваща — казваме кое важи); "активацията винаги включва човешки преглед".
12. **GDPR порталът: 6 права, не 3:** + Access (Art. 15 отчет ≠ export), + Object (Art. 21), + Rectify → "Edit in My Profile"; коригирано Restrict копи; статус на заявката ("Received → In review → Completed, within 30 days").
13. **DPO + жалба ред в Card 7** (Art. 37 — ЗАДЪЛЖИТЕЛЕН DPO при мащабни Art. 9 данни): "Data Protection Officer — dpo@planafter.co" + "File a complaint — КЗЛД / your local authority". Два listrow-а, десет минути работа, огромна правна тежест.

## P2 — важни (12)

14. **Plan Management се влива в Current Plan** (както Who Pays for You днес) — Cancel остава последен, червен; промо кодът само в Payment Methods. (IA)
15. **Един Audit Log:** Card 7 = единствената хронология + export; Card 2 ентрито става "Security Alerts" (само toggle-ите) + линк "See every event → Audit Log". (IA)
16. **Roster-ът read-only:** name · role · status + "Open Record"; Add/Remove/Revoke САМО на record-а (един write-path). (IA)
17. **"What They Can See" ентри в Card 3** — executor visibility toggle-ите се местят от Preferences при субекта си. (IA)
18. **Security alerts стават Always-On** (new login, password change, 2FA change, role added) — канал избираш, събитие не. UI-ът днес противоречи на собственото си копи. (Security)
19. **Export със step-up auth** (password + 2FA) + 24h подготовка + "wasn't you? Cancel" по всички канали + Audit Log ред. Credentials plaintext — отделен, допълнително пазен export. (Security)
20. **Delete с 14-дневен pending** + estate-специфичен консеквенс екран ("Dr. Emily White губи достъп до завещанието и 14 документа") + step-up auth. (Security + Billing)
21. **Cancel = 2 стъпки:** консеквенс карта (плащането тече до 17 апр 2027 · ролите приключват · seat-ът на Emma приключва · DMS се разоръжава) + Pause оферта (save rate 15–30% — Chargebee) → плоско потвърждение. Refund правилото explicit (EU 14-day withdrawal). (Billing)
22. **Seat парите на глас:** add-confirm с прорираната сума; Remove с popup "prorated credit + Emma keeps her account as a free account; her data stays hers". (Billing)
23. **Gift с Order Summary:** "Individual Essential · 1 year · €100.00 · Visa •••• 4242" + правилото за неизкупен подарък ("refund автоматично след 30 дни"); 6-месечната опция или с цена, или отпада. Цена преди плащане е CRD задължение, не UX лукс. (Billing)
24. **Фактурите по state + Billing Details** (име, адрес, VAT ID, receipt email) — EU SaaS без VAT поле е support магнит. (Billing)
25. **Retention таблица** вместо "legal retention rules applied": план съдържание 30 дни · backups 90 · фактури 10 г. (Закон за счетоводството) · consent записи X г. — в Your Data + в delete попъпа + ред в Card 7. (Privacy + Copy)

## P3 — полиш (7)

26. Renames: "Automatic Log Out" → **"Session Timeout"**; "Legal Help & Services" → **"Professional Services"**; "Chatbot"-ът вече е решен. (IA)
27. Secondary E-mail ↔ Recovery e-mail — един модел, казан в sub-а (или read-only mirror, или "independent from your secondary e-mail"). (IA + Security)
28. KYC: Pending/Failed-with-reason състояния, "Not available in your country yet", "name changes need re-verification". (Security)
29. Payment methods: ⋯ меню (Set as Backup / Remove), orange "expires soon", "Processed by [Stripe] — PCI DSS Level 1". (Billing)
30. Plan Health картата (XD, вече планирана) добавя **Legacy секция**: Executor accepted ✓ · activation sane ✓ · grace ≥3d ✓ · phone verified ✓; pending покана >14 дни → ескалация. (Security; Google: auto-2SV → −50% компрометирания.)
31. Биометричното съгласие за Evrotrust (ID + селфи = Art. 9 biometric) — explicit момент + retention на Evrotrust + запис в Consent History. (Privacy)
32. Breach commitment в Always-On списъка: "Security incidents affecting your data — Always On · notify without undue delay, 72h към регулатора". (Privacy)

## Копи пасът (10 конкретни rewrite-а — Copy експертът)

| Сега | Става |
|---|---|
| "Payment failed. Update your method within 7 days to avoid read-only mode." | "We couldn't process your payment. Your plan and data are safe. Update your card within 7 days to keep full access." |
| "End your plan and lock Plan Owner features" | "End your plan. Your data stays saved and you can return anytime." |
| "Deleting removes your data with legal retention rules applied…" | "Deleting removes your data for good. We keep only what the law requires, for as long as it requires. Anyone whose plan you help with will be told your role has ended." |
| "Dead Man's Switch" | **"Inactivity Check-In"** (тялото остава) |
| "Everyone must sign in again…" (Revoke All) | "You'll sign back in with your password and second factor." |
| "OTP" (2 места) vs "one-time code" (1 място) | "one-time code" навсякъде |
| "(EU 650/2012)", "(CRD/UCPD)", "(KYC)" в потребителско копи | Ползата с думи, без цитата |
| "When you're gone — activation and roles" | "How your plan activates, and who carries it forward" |
| "Remove Role" vs "Revoke all access" | "Remove Role" / "Remove All Roles" |
| "NPS feedback", "Search the roster" | "Share your thoughts", "Search your people" |

**Систематичното правило (LOCKED кандидат):** всяко изречение с висок залог води с това, което остава безопасно, после действието — никога с механизма на системата.

---

## План за изпълнение

**Фаза 1 — ✅ ПРИЛОЖЕНА (2026-07-04, верифицирана на живо):** №1 (GDPR порталът и free-state deep-link-ват към Your Data през `setGoYourData()`), №2 (Legacy картата = заключен pad в free/invited; Gifting скрит в grace), №13 (DPO + File a complaint редове), №14 (Plan Management ВЛЯТ в Current Plan: band → полета → storage → бележка → Change/Take Over ред → "Manage" списък с дедупликирани редове; ентрито изтрито), №18 (security alerts = Always On: sign-ins, password/2FA, recovery, role given), №26 (Session Timeout, Professional Services) + целият копи пас (10-те rewrite-а вкл. "Inactivity Check-In" — Violetka може да върне името), №9 (AI toggles OFF + отделен health toggle + Consent History бележка), №4 (Next Automatic Retry поле + "Use PayPal Instead"; изречението за смърт-по-време-на-grace ЧАКА решение), №5 (Next Charge поле във всички платени states), №23 (gift Order Summary pad + жив recalc по план/период — draft цени 6m=50%, 2y=×2), №32 (breach Always-On ред).
**Фаза 2 — нов state + тела:** №3 (legacy state в демо превключвателя), №11 (After Death ентри), №12 (6-те права), №15, №16, №17, №21, №22, №25.
**Фаза 3 — XD флоу екрани:** №6–№8 (DMS преработката + kill switch екран + 2FA multi-method), №19, №20, №28, №30, №31.
**Решения на Виолетка:** dunning политиката при смърт по време на grace (№4), прорационното правило (№5), 6-месечният gift (№23), име "Inactivity Check-In" (копи №4), refund правилото при cancel (№21).


---
**ОТМЕНЕНО РЕШЕНИЕ (Violetka 2026-07-05):** Identity header strip-ът (benchmark P2) е МАХНАТ — "безсмислено е". Апъл патърнът не пасва тук: аватарът и статусът вече живеят в хедера иサイдбара на всяка страница; Settings започва direct със заглавие + търсене + картите. НЕ го връщай.
