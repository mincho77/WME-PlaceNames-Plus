## 2024-03-24 - Hoisting RegExp in Loops
**Learning:** Instantiating `RegExp` objects inside tight loops (or helper functions called within loops) creates significant GC pressure and overhead, even in modern JS engines.
**Action:** Always identify where regexes are created. If they are constant, hoist them to the module/global scope.
**Impact:** 7.65x speedup in `wmepn_wordWrap` microbenchmark.
