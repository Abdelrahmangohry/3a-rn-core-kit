# 3A RN Core — React Native CLI + TypeScript + Redux Toolkit Starter Kit (32+ UI Components)

<p align="center">
  <img src="./assets/rncore-showcase.svg" alt="3A RN Core — Dark/Light, Arabic RTL/LTR & Pure StyleSheet Design System" width="100%" />
</p>

> Production-ready open-source foundation by **3A Digital** ([Abdelrahman Abdelhakim](https://www.linkedin.com/in/abdelrahman-abdelhakim-87141852)) — built with **React Native CLI**, **Strict TypeScript**, **Redux Toolkit**, **Pure StyleSheet Design Tokens**, **32+ Reusable UI Components**, and **Arabic RTL / English LTR** support.

---

## Why 3A RN Core?

Most React Native boilerplates either lock you into Expo or ship with only 3–4 toy components. **3A RN Core** gives mobile engineers a complete, zero-bloat foundation ready for real production apps on **iOS & Android**:

- **React Native CLI + Strict TypeScript** — Full native project control with path aliases (`@/*`).
- **Redux Toolkit Architecture** — Typed `useAppDispatch` / `useAppSelector` hooks + pre-wired `themeSlice`, `languageSlice`, and `uiSlice`.
- **Pure `StyleSheet` Design Token System** — Centralized Dark & Light color palettes, spacing, radii, and typography with memoized `useThemedStyles()` for smooth 60fps rendering.
- **First-Class Arabic (RTL) & English (LTR)** — Typed translation keys (`useTranslation()`) and automatic RTL layout mirroring.
- **Typed REST API Client** — Clean `apiClient` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with Bearer token auth, request timeouts, and structured `ApiError`.
- **32 Production UI Components** — Pure `StyleSheet`, zero heavy UI library lock-in, Dark/Light & RTL-ready.

---

## Included 32 UI Components (`src/components/ui/`)

| Category | Components |
| :--- | :--- |
| **Layout & Typography (5)** | `AppText`, `AppHeader`, `AppDivider`, `Spacer`, `SectionHeader` |
| **Actions & Forms (11)** | `AppButton`, `AppInput`, `SearchBar`, `AppSwitch`, `AppCheckbox`, `AppRadioGroup`, `OtpInput`, `QuantityStepper`, `Chip`, `SegmentedControl`, `PinPad` |
| **Data, E-Commerce & Fintech (9)** | `AppCard`, `AppBadge`, `AppAvatar`, `ListItem`, `StatCard`, `ProgressBar`, `RatingStars`, `PriceTag`, `Accordion` |
| **Feedback, Loaders & Overlays (7)** | `SkeletonBox`, `ToastBanner`, `BottomSheetModal`, `AppModal`, `EmptyState`, `ErrorState`, `FloatingActionButton` |

---

## Folder Structure

```text
rn-core-kit/
├── App.tsx                       # Root Provider + SafeArea + Global Toast
├── tsconfig.json                 # Strict TypeScript + @/* path aliases
├── babel.config.js               # Metro + module-resolver setup
└── src/
    ├── store/
    │   ├── index.ts              # Redux Toolkit configureStore
    │   ├── hooks.ts              # Typed useAppDispatch & useAppSelector
    │   └── slices/
    │       ├── themeSlice.ts     # Dark / Light state
    │       ├── languageSlice.ts  # EN / AR RTL state
    │       └── uiSlice.ts        # Global toast & loading state
    ├── theme/
    │   ├── tokens.ts             # Dark & Light palettes, spacing, radii, typography
    │   └── useTheme.ts           # useTheme() & memoized useThemedStyles()
    ├── i18n/
    │   ├── translations.ts       # Strongly-typed EN & AR dictionary
    │   └── useTranslation.ts     # t(), isRTL, switchLanguage()
    ├── services/
    │   └── apiClient.ts          # Typed Fetch REST client + Bearer auth + timeout
    ├── components/ui/            # 32 Pure StyleSheet UI Components
    └── screens/
        └── ShowcaseScreen.tsx    # Interactive Component Showcase
```

---

## Quick Integration into Any React Native CLI Project

1. Initialize a fresh React Native CLI app (or use your existing project):
   ```bash
   npx @react-native-community/cli@latest init MyApp
   cd MyApp
   ```
2. Install the lightweight core dependencies:
   ```bash
   npm install @reduxjs/toolkit react-redux react-native-safe-area-context
   npm install -D babel-plugin-module-resolver
   ```
3. Copy `src/`, `App.tsx`, `babel.config.js`, and `tsconfig.json` from `rn-core-kit/` into your project.
4. Run on Android or iOS:
   ```bash
   npx react-native run-android
   # or (macOS):
   cd ios && pod install && cd .. && npx react-native run-ios
   ```

---

## Full App Templates Built on 3A RN Core

- **ShopFlow Pro** — Complete E-Commerce React Native CLI Kit (25+ screens, Redux cart/checkout, RTL + Dark/Light)
- **VaultPay Pro** — Luxury Fintech & Digital Wallet Kit (Virtual cards, spending charts, transfers, biometrics)
- Live Interactive Preview: [abdelrahmangohry.github.io/3a-digital](https://abdelrahmangohry.github.io/3a-digital/)

---

## About the Author

Built by **Abdelrahman Abdelhakim** — Mobile Developer (`React Native CLI`, `TypeScript`, `Redux`, `Android Kotlin`, `Flutter`) with prior Visual & UI Design leadership (`OPPO`, `Hindawi`) and live apps shipped to the [App Store](https://apps.apple.com/eg/app/id6738866548) and [Google Play](https://play.google.com/store/apps/details?id=com.Mdarat.Mathani).

- Website & UI Previews: [abdelrahmangohry.github.io/3a-digital](https://abdelrahmangohry.github.io/3a-digital/)
- LinkedIn: [abdelrahman-abdelhakim](https://www.linkedin.com/in/abdelrahman-abdelhakim-87141852)
- Email: `abdelrahman.elgohry22@gmail.com`

---

## License

MIT © 2026 3A Digital — Abdelrahman Abdelhakim
