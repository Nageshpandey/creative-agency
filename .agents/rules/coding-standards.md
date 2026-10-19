# Coding Standards: Concise, Clean & Idiomatic Code

## 1. Core Philosophy
- **KISS (Keep It Simple, Stupid) & YAGNI (You Aren't Gonna Need It):** Never overengineer or add code for hypothetical scenarios.
- **Conciseness over Verbosity:** If logic can be written cleanly in 1–3 lines using modern JavaScript/React, do NOT expand it into 15–20 lines.
- **Readability First:** Concise does not mean cryptic. Code should be clean, modern, and immediately understandable.
- **Zero Dead Code:** Immediately prune unused variables, dead state, unreferenced imports, and orphan components.

## 2. JavaScript & TypeScript Rules
- **Modern Idioms:** Always prefer optional chaining (`?.`) and nullish coalescing (`??`) over nested boolean checks (`a && a.b && a.b.c`).
- **Functional Arrays:** Use declarative array methods (`.map()`, `.filter()`, `.find()`, `.some()`, `.reduce()`, `.includes()`) instead of imperative `for/while` loops with `.push()`.
- **Early Returns (Guard Clauses):** Avoid deep `if/else` nesting. Return early or use simple ternaries (`condition ? a : b`) for straightforward assignments.
- **Destructuring:** Destructure props, state, and objects at the function signature or top of scope.
- **No Redundant Variables:** Avoid creating single-use temporary variables immediately before returning or passing them.
- **Declarative Lookup Tables:** Replace repetitive `if/else if/else if` chains with array lookups (`.find()`) or object/Map record lookups.
- **Strict Typing:** Never use `any`. Use discriminated unions, precise interfaces, or `unknown` with type guards.

## 3. React & Next.js Specific Rules
- **Derived State over useEffect:** Do NOT use `useEffect` + `useState` to calculate values that can be derived directly during render (`const total = items.reduce(...)`).
- **Short Hand Handlers:** Inline simple 1-line event handlers (e.g., `onClick={() => setOpen(false)}` or `onClick={() => setOpen(prev => !prev)}`) instead of creating separate verbose functions.
- **Clean JSX:** Avoid redundant wrapper `<Box>`, `<div>`, or `<React.Fragment>` elements when not needed for styling or keys.
- **Conditional Rendering:** Use short-circuit evaluation (`{isOpen && <Modal />}`) or ternary operators for clean conditionals.
- **Hoisting Static Constants:** Declare static schemas, fixed lists, and immutable options outside the component render function to prevent unnecessary memory allocations on every render.
- **Server Components by Default:** In Next.js App Router, keep pages and components server-rendered unless client interactivity (`useState`, `useEffect`, browser event handlers) is strictly needed.

## 4. Documentation & Comments
- **Self-Documenting Code:** Code must speak for itself via clear, expressive naming.
- **No Obvious Comments:** Do NOT write comments explaining standard lines of code (e.g., avoid `// set state to true` before `setState(true)`). Only comment on non-obvious business logic or algorithmic invariants.
