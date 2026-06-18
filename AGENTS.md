# AGENTS.md

Conviva Custom App Analytics SDK — AI Agent Integration Specification

Repository: `Conviva/conviva-js-custom-app-analytics-sdk`
Package: `@convivainc/conviva-js-custom-app-analytics-sdk`
Language: JavaScript / TypeScript
Platform: Non-browser JavaScript runtimes (Taro mini-programs, Amazon Kepler / VegaOS, React Native, embedded JS)

---

# Purpose

This file is the authoritative operating contract for AI agents integrating this SDK. It takes precedence over all other documentation in this repository.

Agents help developers integrate the SDK correctly, with minimal diffs, using only documented APIs.

---

# Hard Rules

## Never invent SDK APIs

Agents must **only generate code using APIs listed in this document**. Do NOT generate guessed configuration fields, undocumented callbacks, undocumented plugins, undocumented React/Vue providers, or undocumented automatic tracking features.

If a requested feature cannot be implemented using the allowed API surface, the agent must say so explicitly.

## Never fabricate required values

Agents must never invent Conviva customer keys, application identifiers, app versions, user identifiers, or metadata values. Missing values must be requested from the developer or marked clearly as placeholders:

```js
const CONVIVA_CUSTOMER_KEY = "REPLACE_ME";
```

## Always pair the SDK with a platform adapter package

This SDK requires a companion adapter package per target runtime. Agents must install and pass the correct adapter for the developer's platform:

| Platform | Adapter package | Adapter factory |
|---|---|---|
| Taro mini-program | `@convivainc/conviva-js-custom-app-analytics-sdk-taro-adapters` | `createTaroAdapters(Taro)` |
| Amazon Kepler / VegaOS RN | `@convivainc/conviva-js-custom-app-analytics-sdk-vegaos-adapters` | `await createVegaOSAdapters()` |

If the developer's platform is not in this list, ask which runtime they are targeting before proceeding.

## Minimize codebase modifications

Modify as few files as possible. Prefer existing bootstrap points (e.g. `App.tsx`, `app.ts`). Avoid refactoring unrelated logic. **Smallest safe diff.**

## SDK initialization must occur exactly once

Never initialize the SDK inside render functions, loops, navigation hooks that run repeatedly, or frequently remounted components. Initialize once at app boot.

## Never implement optional APIs without explicit request

All APIs marked `[OPTIONAL]` in the API surface block must not be added to any integration unless the developer explicitly asks for them.

## Always wrap integration code using try-catch

All Conviva integration code generated into the application must be wrapped in try/catch blocks. The SDK's own internals are exception-safe, but agent-generated host-side wiring must not introduce unhandled exceptions.

---

# Allowed SDK API Surface

```js
import {
  convivaAppTracker,         // Initialize SDK (called exactly once)
  setUserId,                 // Set authenticated user identity
  trackPageView,             // Track navigation / screen view
  trackCustomEvent,          // [OPTIONAL] Track business events
  trackRevenueEvent,         // [OPTIONAL] Track purchase / revenue events
  trackError,                // [OPTIONAL] Report application errors
  trackNetworkRequest,       // [OPTIONAL] Manually track network requests
  trackVideoEvent,           // [OPTIONAL] Track Conviva video analytics events
  trackClick,                // [OPTIONAL] Click — recommended; populate `xpath` for stable locator
  trackAppBackground,        // [OPTIONAL] App lifecycle: background
  trackAppForeground,        // [OPTIONAL] App lifecycle: foreground
  setCustomTags,             // [OPTIONAL] Add session-level metadata
  unsetCustomTags,           // [OPTIONAL] Remove session-level metadata
  getClientId,               // [OPTIONAL] Retrieve Conviva client ID — only for special cases (e.g. multi-domain)
  setClientId,               // [OPTIONAL] Provide client ID — only for special cases
  ConvivaDeviceMetadata      // [OPTIONAL] Device metadata schema — required only for TV/STB environments
} from "@convivainc/conviva-js-custom-app-analytics-sdk";
```

---

# Required Inputs Before Integration

| Field              | Required | Purpose / Example                              |
| ------------------ | -------- | ---------------------------------------------- |
| convivaCustomerKey | Yes      | `"abc123"` — provided by Conviva               |
| appId              | Yes      | `"VideoApp Taro"`, `"VideoApp VegaOS"`         |
| appVersion         | Yes      | `"1.0.0"`                                      |
| target platform    | Yes      | `Taro`, `VegaOS / Kepler`, or `Other RN`       |
| host bootstrap file| Often    | where to add the init snippet (`App.tsx`, etc.) |
| user identity      | Often    | for `setUserId`; verify not PII                |

---

# Supported Integration Modes

Runtimes: Taro mini-programs (WeChat, Alipay, ByteDance), Amazon Kepler / VegaOS React Native, other React Native runtimes (with custom adapters), and WebView surfaces inside non-browser apps.

This package supports **both NPM and script-tag** integration. The same UMD bundle is published to NPM and to Conviva's CDN at `https://sensor.conviva.com/customappanalytics/releases/v<version>/conviva-js-custom-app-analytics-sdk.umd.min.js`.

- For NPM (Taro / VegaOS / RN): use the `import` patterns shown below.
- For script tag (WebView / embedded JS): load the CDN URL and access APIs via the `convivaCustomTracking` global.

**Browser DOM integration for regular web apps is NOT the primary target of this package.** For pure-browser web integration, prefer:
- `https://github.com/Conviva/conviva-js-appanalytics` (NPM)
- `https://github.com/Conviva/conviva-js-script-appanalytics` (CDN script)

---

# Agent Integration Workflow

## NPM (Taro, VegaOS, RN)

1. **Confirm the target runtime** with the developer (Taro / VegaOS / other RN).
2. **Install both packages:** the SDK plus the matching adapter.
3. **Find the app bootstrap file** (single entry point that runs once at app launch).
4. **Add the init call** wrapped in try/catch. The adapter factory returns `{ httpTransport, storage, timers }` which must be **spread** into the config (these are top-level config fields, not nested under an `adapters` key):
   ```ts
   try {
     const adapters = createTaroAdapters(Taro);  // or: await createVegaOSAdapters()
     convivaAppTracker({
       appId: "REPLACE_ME",
       convivaCustomerKey: "REPLACE_ME",
       appVersion: "REPLACE_ME",
       ...adapters,
     });
   } catch (e) {
     // Conviva SDK init failed — tracking will be disabled, host app continues
   }
   ```
5. **Add `trackPageView` calls** at navigation points (router transitions, screen mounts).
6. **Stop.** Do not add `[OPTIONAL]` APIs unless explicitly requested.

## Script tag (WebView / embedded JS)

1. **Verify the latest version** from this repository's GitHub Releases. Do not hardcode the version unless the developer explicitly requests one.
2. **Add the script tag to the host page's `<head>`:**
   ```html
   <script src="https://sensor.conviva.com/customappanalytics/releases/vREPLACE_ME_VERSION/conviva-js-custom-app-analytics-sdk.umd.min.js"></script>
   ```
3. **Add the init snippet** (immediately after the script tag), wrapped in try/catch:
   ```html
   <script>
     (function () {
       try {
         var tracker = convivaCustomTracking.convivaAppTracker({
           appId: "REPLACE_ME",
           convivaCustomerKey: "REPLACE_ME",
           appVersion: "REPLACE_ME"
           // adapters omitted — built-in browser fallbacks are used automatically
         });
         tracker.trackPageView({ title: document.title });
       } catch (e) {
         // Conviva SDK init failed — tracking disabled, host page continues
       }
     })();
   </script>
   ```
4. **Stop.** Do not add `[OPTIONAL]` APIs unless explicitly requested.

---

# Per-API Behavior Notes

Each entry lists required (`✅`) vs optional fields. Anything not listed is forbidden — do not invent fields.

- **`convivaAppTracker(config)`** — must be called **once**. Returns a tracker handle. Subsequent calls in the same app are silently ignored.
  - ✅ `convivaCustomerKey: string`, `appId: string`
  - Optional: `appVersion`, `platform`, `httpTransport` / `storage` / `timers` (required in non-browser runtimes), `deviceMetadata`, `endpoint`, `useStm`, `bufferSize`, `connectionTimeout`, `maxJitterDelayMs`, `anonymousTracking`, `customHeaders`, `plugins`, `proxyGatewayUrl`, `gatewayUrl`, `trackerConfigUrl`.
- **`trackPageView({ title, url? })`**
  - ✅ `title: string` — there is **no** DOM `document.title` fallback in custom-tracker.
  - Optional: `url: string` (defaults to `''`; use `'/cart'`-style paths in non-DOM runtimes), `contextCallback`, plus shared `context` / `timestamp`.
- **`trackCustomEvent({ name, data })`**
  - ✅ `name: string` (non-empty, non-whitespace), `data: any` (non-string values are JSON-stringified).
- **`trackRevenueEvent({ totalOrderAmount, transactionId, currency, ... })`**
  - ✅ `totalOrderAmount: number`, `transactionId: string`, `currency: string` (ISO 4217).
  - Optional: `taxAmount`, `shippingCost`, `discount`, `cartSize`, `paymentMethod`, `paymentProvider`, `orderStatus`, `items[]` (each item: optional `productId`, `name`, `sku`, `category`, `unitPrice`, `quantity`, `discount`, `brand`, `variant`), `extraMetadata`.
- **`trackNetworkRequest({ requestDetails, responseDetails })`**
  - ✅ `requestDetails: object`, `responseDetails: object`.
  - Pass `requestTimestamp` (ms, `Date.now()`) on `requestDetails` and `responseTimestamp` on `responseDetails` so the SDK can compute `duration` — both timestamp fields are consumed internally and replaced by `duration` in the emitted payload.
- **`trackClick({ xpath?, id?, text?, ... })`**
  - Optional but **strongly recommended:** `xpath` (stable element locator).
  - Optional: `id`, `elementName`, `class`, `name`, `text`, `placeholder`, `value`, `checked`, plus any custom keys explicitly listed in remote-config `clickcc.collectattr`.
  - Gated by remote-config `clickcc.en`; respects `clickcc.collect` / `clickcc.block` conditional-collection rules.
- **`trackError({ message, ... })`**
  - ✅ `message: string` (truncated to 2048 chars).
  - Optional: `filename`, `lineno`, `colno`, `error` (Error; stack truncated to 8192 chars).
- **`trackAppBackground({ backgroundIndex })`** — ✅ `backgroundIndex: number` (monotonic counter for the session).
- **`trackAppForeground({ foregroundIndex })`** — ✅ `foregroundIndex: number` (monotonic counter for the session).
- **`setUserId(userId)`** — pass `null` or `undefined` to clear. **Do not pass PII** (emails, phone numbers, real names).
- **`setCustomTags(tags)`** — ✅ `tags: Record<string, string>`. **`unsetCustomTags(keys)`** — ✅ `keys: string[]`.
- **All `track*` methods are sampling-gated.** When the remote-config-controlled sampling mode is `NONE`, all events are silently dropped.
- **All `track*` methods accept an optional second arg `trackers?: string[]`** — list of tracker namespaces to dispatch to. Omit to dispatch to all registered trackers.

# Adapters (for non-browser runtimes)

The SDK requires three platform adapters. Prefer the companion adapter package for the developer's runtime; only generate custom adapter code when the runtime isn't covered.

| Runtime | Adapter package | Factory |
|---|---|---|
| Taro mini-program | `@convivainc/conviva-js-custom-app-analytics-sdk-taro-adapters` | `createTaroAdapters(Taro)` |
| Amazon Kepler / VegaOS | `@convivainc/conviva-js-custom-app-analytics-sdk-vegaos-adapters` | `await createVegaOSAdapters()` (async!) |
| Other (custom) | — | Implement the three interfaces directly (see README "Custom Adapters" section). Import types from `@convivainc/conviva-js-custom-app-analytics-sdk`: `HttpTransport`, `HttpResponse`, `StorageAdapter`, `TimerAdapter`. |

Adapter interface contracts (must NEVER throw; degrade silently):
- `HttpTransport.sendRequest(url, method, options?) → Promise<HttpResponse>` — single method covering both POST (event delivery) and GET (RC fetch); return `{ status: 0, body: '', headers: {} }` on transport failure.
- `StorageAdapter.getItem/setItem/removeItem` — **synchronous**. If platform storage is async, pre-hydrate Conviva-owned keys (`Conviva*`, `convivaOutQueue_*`) into an in-memory map at boot (the VegaOS adapter does this).
- `TimerAdapter.setTimeout/setInterval/clearTimeout/clearInterval` — same shape as standard JS timer functions.

---

# Common Mistakes to Avoid

- ❌ Calling `convivaAppTracker()` inside a React component render function.
- ❌ Forgetting to `await createVegaOSAdapters()` (the VegaOS adapter is async).
- ❌ Hardcoding `convivaCustomerKey` from a sample / blog post — always use a placeholder for the developer to fill.
- ❌ Adding `[OPTIONAL]` APIs without being asked.
- ❌ Wrapping individual `track*` calls in try/catch — the SDK already does this internally. Only the init call needs an outer try/catch.
