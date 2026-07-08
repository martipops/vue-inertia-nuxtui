# nuxt/ui#6695 repro

Minimal reproduction for https://github.com/nuxt/ui/issues/6695 — `UHeader`'s
`autoClose` doesn't work under the Inertia adapter because the `useRoute()`
stub returns a non-reactive snapshot of `fullPath`.

No separate backend framework is needed: `vite.config.js` adds a small dev
middleware that speaks just enough of the
[Inertia protocol](https://inertiajs.com/the-protocol) to serve two pages
(`/` and `/about`).

## Run

```bash
npm install
npm run dev
```

## Reproduce

1. Shrink the preview viewport so `UHeader` collapses into its mobile menu.
2. Open the mobile menu.
3. Click a nav link inside the menu body (e.g. "About").
4. Expected: the menu closes (`autoClose` defaults to `true`).
   Actual: the menu stays open.
