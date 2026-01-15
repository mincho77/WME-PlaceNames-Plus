## 2024-05-22 - Regex Hoisting in Loops
**Learning:** Instantiating `RegExp` objects inside tight loops (like character iteration) causes massive performance degradation in JS engines. Hoisting them to module scope allows compilation/caching.
**Action:** Always check for `new RegExp()` or `/.../` inside `for/while` loops and hoist them.

## 2024-05-22 - String Concatenation vs Array.join
**Learning:** In this environment (Node/V8), simple string concatenation (`+`) is significantly faster (approx 2x) than `Array.join('')` for building strings in loops.
**Action:** Prefer `str + val` over `[str, val].join('')` for simple concatenations.
