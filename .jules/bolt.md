## 2026-01-31 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (or functions called repeatedly in loops) causes significant performance overhead due to recompilation of the regex pattern.
**Action:** Hoist `RegExp` objects to the module/global scope so they are instantiated only once.
