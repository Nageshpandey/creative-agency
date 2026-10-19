<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Coding Standards: Concise, Clean & Idiomatic Code

## 1. Core Philosophy
- **KISS & YAGNI:** Never overengineer or add code for hypothetical scenarios.
- **Conciseness over Verbosity:** If logic can be written cleanly in 1–3 lines using modern JavaScript/React, do NOT expand it into 15–20 lines.
- **Readability First:** Concise does not mean cryptic. Use clean, modern idioms.
- **Zero Dead Code:** Prune unused variables, dead state, unreferenced imports, and orphan components.

## 2. JavaScript / TypeScript Rules
- **Modern Idioms:** Always prefer optional chaining (`?.`) and nullish coalescing (`??`) over nested boolean checks.
- **Functional Arrays:** Use `.map()`, `.filter()`, `.find()`, `.some()`, `.reduce()`, and `.includes()` directly instead of imperative loops.
- **Early Returns (Guard Clauses):** Avoid deep `if/else` nesting. Return early or use simple ternaries for assignments.
- **Destructuring:** Destructure props, state, and objects at the function signature or top of scope.
- **No Redundant Variables:** Avoid creating single-use temporary variables.
- **Declarative Lookup Tables:** Replace repetitive `if/else if/else if` cascades with array/map lookups (`.find()`).
- **Strict Typing:** Avoid `any`. Use discriminated unions, precise interfaces, or `unknown` with type guards.

## 3. React & Next.js Specific Rules
- **Derived State over useEffect:** Do NOT use `useEffect` + `useState` to calculate values that can be derived directly during render.
- **Short Hand Handlers:** Inline simple 1-line event handlers (e.g., `onClick={() => setOpen(false)}`).
- **Clean JSX:** Avoid redundant wrapper `<Box>`, `<div>`, or `<React.Fragment>` elements.
- **Conditional Rendering:** Use short-circuit evaluation (`{isOpen && <Modal />}`) or ternary operators.
- **Hoisting Static Constants:** Declare static schemas, fixed lists, and immutable options outside component render functions.
- **Server Components by Default:** Keep components server-rendered unless client hooks or browser event handlers are needed.

## 4. Documentation & Comments
- **Self-Documenting Code:** Code must speak for itself via clear naming.
- **No Obvious Comments:** Do NOT write comments explaining standard lines of code. Only comment on non-obvious business logic.
