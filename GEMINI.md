# Project Rules & Coding Standards

Refer to the full coding standards defined in [coding-standards.md](file:///c:/Users/HP240G9/OneDrive/Documents/next%20seo/.agents/rules/coding-standards.md) and [AGENTS.md](file:///c:/Users/HP240G9/OneDrive/Documents/next%20seo/AGENTS.md).

Always enforce:
- **KISS & YAGNI:** Never write unneeded or speculative code. Prune dead state and orphan components.
- **Conciseness over Verbosity:** Use modern JavaScript/TypeScript idioms (`?.`, `??`, destructuring, `.map()`, `.filter()`, `.find()`).
- **Declarative Patterns:** Lookup tables and arrays over 10-level `if/else` ladders.
- **React Best Practices:** Derived state over `useEffect`, inline single-line event handlers, hoist static objects outside component bodies.
- **Server Components:** Default to Next.js React Server Components unless client hooks are necessary.
