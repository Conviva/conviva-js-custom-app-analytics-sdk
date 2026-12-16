# Changelog

## 2.3.2 (17/Dec/2026)
* Updates the Diagnostic Info feature to have level based control, still disabled by default. It reports remote configuration failures, event delivery errors and errors encountered while tracking events.

## 2.2.0 (17/Jun/2026)
* First production release of the Conviva Custom App Analytics SDK — a lightweight, runtime-agnostic Conviva DPI sensor for non-browser JavaScript runtimes (Taro mini-programs, Amazon Kepler / VegaOS, React Native, embedded JS, WebView surfaces).
* Public API: `convivaAppTracker`, `trackPageView`, `trackCustomEvent`, `trackRevenueEvent`, `trackError`, `trackNetworkRequest`, `trackVideoEvent`, `trackClick`, `trackAppBackground`, `trackAppForeground`, `setUserId`, `setCustomTags`, `unsetCustomTags`, `setClientId`, `getClientId`, `setConversationId`, `setCustomUrl`, `setDocumentTitle`, `setReferrerUrl`, `flushBuffer`, `setBufferSize`, `setCollectorUrl`, `enableAnonymousTracking`, `disableAnonymousTracking`, `clearUserData`, `getPageViewId`, `preservePageViewId`, `getSamplingMode`, `addPlugin`, `cleanup`.
* Pluggable adapter interfaces (`HttpTransport`, `StorageAdapter`, `TimerAdapter`) for any runtime, with companion adapter packages shipped separately:
  * `@convivainc/conviva-js-custom-app-analytics-sdk-taro-adapters` — Taro mini-program runtime (WeChat, Alipay, ByteDance, QQ, H5).
  * `@convivainc/conviva-js-custom-app-analytics-sdk-vegaos-adapters` — Amazon Kepler / VegaOS React Native runtime.
* Built-in browser fallback adapters when running in WebView / browser surfaces via the UMD script tag — no adapter package required.
* Defensive coding contract: every public API and adapter method is wrapped in try/catch with safe fallbacks — the SDK never throws an uncaught exception into the host app.
* Pre-initialization queueing: API calls made before `convivaAppTracker()` is initialized are queued and replayed once the tracker is ready.
* Remote-config driven sampling, batching, click conditional collection, network request conditional collection, and feature gating.
