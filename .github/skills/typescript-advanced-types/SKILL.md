---
name: typescript-advanced-types
description: TypeScript advanced type-system guidance for generics, conditional types, mapped types, template literals, utility types, and type-safe React applications.
---

# TypeScript Advanced Types

Use TypeScript types to express invariants while keeping public APIs understandable.

## Guidelines

- Prefer `unknown` to `any`.
- Use interfaces for object shapes and unions/types for constrained or composed values.
- Let TypeScript infer local values and return types unless an explicit contract improves clarity.
- Use generics for reusable functions and components, with constraints when operations require capabilities.
- Use discriminated unions for state machines and mutually exclusive variants.
- Use type guards to narrow unknown values safely.
- Prefer `satisfies` for validating configuration without losing literal inference.
- Use `Readonly`, `Partial`, `Required`, `Pick`, `Omit`, and `Record` only when they clarify intent.
- Avoid deeply nested recursive types and unnecessary type assertions.
- Keep strict compiler options enabled and verify public types with focused type tests.

## React Patterns

```tsx
type Status =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success'; data: unknown }
  | { state: 'error'; message: string };

interface CardProps {
  title: string;
  children?: React.ReactNode;
}
```
