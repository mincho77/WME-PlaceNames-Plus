## 2024-05-23 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside hot loops (e.g. `wmepn_wordWrap` iterating over string characters) causes significant performance degradation.
**Action:** Hoist stateless regexes to module/script scope.
