## 2024-05-22 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (or functions called within loops) creates significant overhead. In `wmepn_wordWrap`, moving the regex creation to the global scope and using string concatenation instead of array joining improved performance by ~5x in benchmarks.
**Action:** Always look for `new RegExp` or regex literals inside frequent loops. Hoist them to module/global scope when they don't depend on dynamic variables. Prefer `+=` string concatenation over `Array.join('')` for simple string building in this environment.
