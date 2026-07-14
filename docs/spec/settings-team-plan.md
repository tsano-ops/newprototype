# Settings — Product Team Plan (2026-07-03)

Целта: напълно функциониращ, световно ниво Settings — всяка функция със смислена следваща стъпка (в продукта И в пощата). Роли, задачи, deliverables.

| Роля | Задачи | Deliverables | Статус |
|---|---|---|---|
| **Product Lead** | IA, ред, state-модел, приоритети (benchmark P1–P7); приемане | settings-menu-spec.md, settings-benchmark.md, това | ✅ |
| **UX Writer** | Copy пас по Apple стандарта: "Your Data", без "chatbot", Legacy човешка субтитла, split на upsell от Support; тонът на 6-те имейла (спокоен, без удивителни) | Копи в прототипа + emails/ | ▶ този pass |
| **Design Systems Engineer** | Identity header (Apple ID pattern), Settings search, икони дедупликация, Current Plan мини-карта (плоските plan цветове), канонична email визия (logo, серифни заглавия, band-ове, CTA pill) | settings.html (през генератора) + emails/_skeleton | ▶ този pass |
| **Flows Engineer** | State-driven AI Advisor (гони реалната дупка, зелено при всичко ✓); всяко flow завършва с продуктова стъпка + "виж имейла" preview; search филтърът на живо | settings.html JS | ▶ този pass |
| **Email Designer** | Транзакционната поредица: Gift received · Family invite (Family Code) · Take-over confirmed (+ фактурни редове) · Payment failed (grace) · Role invite (Executor) · Sponsorship ending — всичките в дизайн системата | `html-prototype/emails/` + галерия index | ▶ този pass |
| **QA** | Програмната дизайн проверка след промените; walkthrough на 6-те журнита + email връзките | settings-audit.md ъпдейт | ▶ този pass |

## Картата "функция → следваща стъпка → имейл"
| Функция | Продуктова стъпка | Имейл (получател) |
|---|---|---|
| Send Gift | toast + Preview | **gift-received** (получателят) |
| Add Family Member | преход self→family + Preview | **family-invite** + Family Code (членът) |
| Take Over / Become / Change Plan | state + strip + Preview | **takeover-confirmed** + фактура (собственикът) |
| Payment failed (Grace) | банер + Update hero | **payment-failed** (собственикът) |
| Add Role (Executor…) | roster Pending | **role-invite** (поканеният) |
| Sponsorship наближава край | Take Over hero | **sponsorship-ending** (спонсорираният, 45 дни по-рано) |

XD следващи (не в този pass): Plan Health карта (дясна колона), Preview as Executor, KYC/Authenticator екрани.
