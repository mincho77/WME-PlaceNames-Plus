## 2024-05-23 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (or frequently called functions) significantly degrades performance in this environment. Benchmarking showed a ~3x speedup by hoisting.
**Action:** Hoist static `RegExp` objects to the module/global scope to avoid unnecessary object creation.
