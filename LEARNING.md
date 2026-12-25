# Project Audit – Day 2 

## 1. What I Built
- Created a Next.js application using pnpm.
- Successfully ran the development server.
- Production build passed successfully.

## 2. What I Don't Understand
- Core Web Vitals.
- Accessibility testing.
- Performance optimization.

## 3. What I Want to Improve
- Performance
- Accessibility
- TypeScript
- Testing

## 4. Lighthouse Audit

Preliminary Results:
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100

Note: Lighthouse reported that Chrome extensions and stored browser data may affect the results. A clean Incognito audit is still required.

## 8. Lessons From Recent UI and Audit Work

- Reusable form fields should expose native input props and optional label, hint, and error props. Connect labels and descriptions with IDs, and set `aria-invalid` when an error is present.
- Keep component colors semantic. Define theme values in `globals.css` for both `:root` and `[data-theme="dark"]`, then expose them through `@theme inline` so Tailwind utilities can use names such as `bg-surface` and `text-primary`.
- A hydration warning can come from the browser environment rather than app rendering. The reported `cz-shortcut-listen` body attribute was added by an extension. `suppressHydrationWarning` on the root `<html>` silences the mismatch at that element; disabling the extension for localhost removes the source.
- Lighthouse results can be affected by extensions and existing IndexedDB data. Recheck performance in a clean Incognito window or profile with extensions disabled before treating the score as representative.

## 9. Issue Notes

### Browser extension hydration mismatch

1. **What the issue is:** A browser extension adds the `cz-shortcut-listen` attribute to `<body>` before React hydrates, so the browser DOM does not match the server-rendered HTML.
2. **Which metric it affects:** It is a hydration and console correctness issue. It does not directly map to a Lighthouse performance metric, though extension activity can affect audit results.
3. **First idea for fixing it:** Disable the extension on localhost and reload. `suppressHydrationWarning` on the root `<html>` can suppress a mismatch warning for attributes at that element, but it does not remove the extension-added body attribute.

### Lighthouse environment warnings

1. **What the issue is:** Extensions and previously stored IndexedDB data may affect page loading during the audit, making the measured result less representative of a clean visit.
2. **Which metric it affects:** Primarily Performance and its load-related metrics, such as Largest Contentful Paint and Total Blocking Time. The warning alone does not identify which metric changed or by how much.
3. **First idea for fixing it:** Rerun Lighthouse in an Incognito window or clean Chrome profile with extensions disabled. If needed, clear the site's stored data before auditing again.

## 5. axe Accessibility Audit

- Tool: axe DevTools
- Total issues: 0
- Critical: 0
- Serious: 0
- Moderate: 0
- Minor: 0
- Guided issues: 0
- Manual issues: 0

## 6. TypeScript Audit

- Search keyword: any
- Search location: app/**
- Result: No matches found.

## 7. Top Three Improvements

To be decided after reviewing the final Lighthouse report and project code.
