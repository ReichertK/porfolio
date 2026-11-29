---
name: vercel-composition-patterns
description: React composition patterns for scalable components and reusable APIs. Use for compound components, context providers, render props, component architecture, and React 19 API migration.
license: MIT
metadata:
  author: vercel
  version: "1.0.0"
---

# React Composition Patterns

Use composition to build flexible, maintainable React components.

## Guidelines

- Replace boolean prop proliferation with explicit variant components or compound components.
- Use shared context for compound components and provider/sibling state sharing.
- Keep provider implementations as the single owner of state management.
- Lift state only to the provider or nearest shared ancestor that needs it.
- Define explicit interfaces for state, actions, and metadata when components are dependency-injected.
- Prefer `children` composition over render-prop APIs.
- Keep implementation details private and expose small, intentional component APIs.
- Avoid forwarding implementation props through many layers.

## React 19 Note

This project uses React 18. Skip React 19-only guidance such as removing `forwardRef` or replacing `useContext()` with `use()`.
