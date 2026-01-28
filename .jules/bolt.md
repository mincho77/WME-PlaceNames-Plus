## 2025-05-23 - Dynamic RegExp Instantiation in Loops
**Learning:** Creating `new RegExp` objects inside loops (especially nested ones) is a massive performance killer. In `wmepn_wordWrap`, a regex was being re-created for every character check.
**Action:** Hoist RegExp objects to module/global scope or outside loops. Also, avoid `Array.join('')` for simple string concatenation in tight loops; `+` operator is significantly faster in modern JS engines for this case. Benchmarks showed ~10x speedup (from ~339ms to ~33ms).
