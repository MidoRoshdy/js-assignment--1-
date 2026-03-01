# Part 2: Essay Questions

## 1.

**forEach:** Array method, runs a callback per element. No `break`/`continue`, returns `undefined`. Arrays only.

**for...of:** Loop over any iterable. You can use `break`/`continue` and return from inside a function.

Use forEach for simple side effects. Use for...of when you need break/continue or non-array iterables.

---

## 2.

**Hoisting:** Declarations are treated as if at the top of the scope. Only the declaration moves, not the assignment. `var` is `undefined` until assigned. `let`/`const` exist but are not initialized until their line.

**TDZ:** From scope start until the `let`/`const` line. Using the variable there gives `ReferenceError`.

---

## 3.

**===** Compares value and type. No conversion. Different type → `false`.

**==** Compares value and may convert types first. Prefer **===**. Use **==** only for loose equality (e.g. `null` and `undefined`).

---

## 4.

**try-catch:** Risky code in `try`. On error, run goes to `catch`. `finally` runs always.

**Async:** Async runs later. `try` only catches sync errors inside it. For async use `.catch()` or try-catch around `await`, or errors stay unhandled and can crash the app.

---

## 5.

**Conversion:** You convert in code (e.g. `Number("123")`, `String(42)`).

**Coercion:** The engine converts automatically (e.g. `"5"+3`, `==`). Conversion = explicit. Coercion = implicit.
