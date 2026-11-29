---
name: tailwind-css-patterns
description: Tailwind CSS utility-first styling patterns for responsive React interfaces, component extraction, dark mode, performance, and accessibility.
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

# Tailwind CSS Development Patterns

Use Tailwind utilities for responsive, accessible interfaces in this project.

## Instructions

1. Start with mobile styles, then add `sm:`, `md:`, `lg:`, and `xl:` variants.
2. Use the existing Tailwind theme and design tokens.
3. Prefer utility composition over `@apply`.
4. Extract repeated utility combinations into reusable React components.
5. Include focus styles, semantic HTML, ARIA labels, and reduced-motion handling.
6. Keep template paths in the Tailwind content configuration so required classes are not purged.
7. Test every changed layout at multiple breakpoints.

## Common Patterns

```tsx
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  <article className="rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900">
    <h2 className="text-xl font-semibold">Title</h2>
  </article>
</div>
```

## Accessibility

- Do not rely on color alone to communicate state.
- Preserve visible keyboard focus indicators.
- Use labels for form controls and descriptive text for icon-only buttons.
- Respect `prefers-reduced-motion`.
- Validate text contrast and responsive reflow.

## Troubleshooting

- Missing classes: verify `tailwind.config.cjs` content paths.
- Responsive styles not applying: put responsive prefixes after the base utility, for example `flex md:grid`.
- Dark mode issues: ensure the configured `darkMode` strategy and initial document class are aligned.
