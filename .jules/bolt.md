## 2025-02-18 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (or functions called within loops) creates significant overhead due to object allocation and compilation, even if the regex pattern is static.
**Action:** Always hoist static regexes to the module/global scope. This provided a ~6x speedup in text processing functions.

## 2025-02-18 - String Concatenation vs Array.join
**Learning:** In this environment (likely older V8 or specific browser context implied by userscript target), direct string concatenation (`a + b`) proved significantly faster and simpler than `[a, b].join('')` for simple concatenations.
**Action:** Prefer `+` operator for simple string concatenation unless building large strings from many parts dynamically.
