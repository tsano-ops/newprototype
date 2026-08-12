# PlanAfter — Mobile App (Prototype)

Self-contained native-app prototype for **Apple (iOS)** and **Google (Android)**.
Single responsive build — the design, navigation and interactions are identical on
both platforms; only OS chrome (status bar, safe areas) differs at runtime.

## What's inside
```
mobile-app/
├── index.html      ← the full app (open this)
├── assets/         ← every file the app needs — nothing external
│   ├── PlanAfter logo.svg
│   ├── Profile_img@2x.png                 (Plan Owner photo — Sarah)
│   ├── ai-image@2x.png                    (AI assistant particle image)
│   ├── ai-video.mp4                       (AI assistant particle video)
│   └── OnBoarding Background image@2x.png (auth cloud background)
└── README.md
```

## How to run
- **Desktop preview:** open `index.html` directly, then narrow the window under
  480px (or Chrome DevTools → device toolbar → iPhone) for full-bleed app mode.
- **On a phone (Apple / Google):** serve the folder and open on the device —
  it renders full-screen and can be added to the home screen (PWA-like).
  ```
  cd mobile-app && python3 -m http.server 8080
  # then open http://<your-ip>:8080 on the phone
  ```

## Flow
`Welcome → Sign Up / Login → App`

**App navigation (native standards):**
- Bottom tab bar: **☰ Menu · Plan · AI · Vault · Circle**
- **Menu** (leftmost) = full site map: every section + subsection of the platform,
  plus Home/Dashboard and Settings (9 sub-pages).
- **Navigation stack:** any row pushes a detail screen (slide-in, back button,
  tab bar persists) — the iOS/Android norm.
- **AI** (centre orb) = real particle video, opens a bottom sheet.

## Platform notes
- **Apple (iOS):** status bar + notch safe-areas handled via `env(safe-area-inset-*)`.
  In production this ships as a native shell (SwiftUI / React Native) wrapping the
  same design language.
- **Google (Android):** identical layout; Material back-gesture maps to the stack
  `pop()`. Edge-to-edge with the same safe-area handling.

Design language, tokens and assets are shared with the web platform
(`PlanAfter-Prototype`). This is the mobile **app**, not the responsive web view.
