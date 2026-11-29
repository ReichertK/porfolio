---
name: vercel-react-best-practices
description: React and Next.js performance optimization guidelines from Vercel Engineering. Use for React components, data fetching, bundle optimization, re-rendering, rendering performance, and refactoring.
license: MIT
metadata:
  author: vercel
  version: "1.0.0"
---

# Vercel React Best Practices

Apply these guidelines when writing, reviewing, or refactoring React code.

## Rule Categories

1. **Eliminating waterfalls**: start independent promises early, await late, and use Suspense boundaries.
2. **Bundle size**: avoid barrel imports, load heavy modules conditionally or dynamically, and defer third-party code.
3. **Client data fetching**: deduplicate requests and event listeners; keep localStorage schemas versioned.
4. **Re-render optimization**: derive state during render, use primitive effect dependencies, stabilize callbacks, and use transitions for non-urgent updates.
5. **Rendering performance**: hoist static JSX, avoid defining components inside components, use conditional rendering, resource hints, and content visibility for long lists.
6. **JavaScript performance**: combine iterations, use early exits, Maps/Sets for repeated lookups, immutable sorted helpers, and idle callbacks for low-priority work.

## React 18 Project Guidance

- Use direct component imports to avoid broad barrel bundles.
- Keep effects focused and put interactions in event handlers where appropriate.
- Do not memoize trivial components or primitive expressions.
- Split hooks with independent dependencies instead of combining unrelated state.
- Move frequently changing transient values to refs.
- Derive booleans and values during render instead of mirroring them in state or effects.
- Use `Promise.all()` for independent async operations and `useDeferredValue()` or transitions for expensive, non-urgent UI updates.
- Use passive, deduplicated event listeners and clean them up.
