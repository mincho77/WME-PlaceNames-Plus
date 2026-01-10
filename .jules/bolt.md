## 2024-05-22 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (or functions called in loops) is a significant performance bottleneck in this environment. Hoisting them to module scope provided a ~12x speedup.
**Action:** Always hoist static Regex definitions to the module scope or a static variable.

## 2024-05-22 - String Concatenation
**Learning:** Direct string concatenation (`+` operator) is significantly faster than `Array.join('')` for simple string building in this environment.
**Action:** Use `+` for simple string concatenations.
