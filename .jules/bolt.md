## 2026-01-19 - Regex Instantiation and String Building
**Learning:** Instantiating `RegExp` objects inside a tight loop is a massive performance killer (O(N) allocations). Hoisting them to module scope creates a reusable singleton.
**Action:** Always hoist static RegExps out of loops and functions.

## 2026-01-19 - String Concatenation vs Array.join
**Learning:** In this specific JS environment, direct string concatenation (`+`) was measured to be significantly faster than `Array.join('')` for simple string building.
**Action:** Prefer `+` for string building in this codebase unless dealing with massive arrays where `join` might be optimized.
