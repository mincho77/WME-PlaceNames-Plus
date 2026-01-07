## 2026-01-07 - [Hoisting RegExp and String Concatenation]
**Learning:** Instantiating `RegExp` objects inside loops (or functions called in loops) is a major performance killer in JS. Hoisting them to module scope provided a ~80-90% speedup in the hot path. Also, direct string concatenation (`+`) proved faster than `Array.join('')` for small number of strings.
**Action:** Always check for object creation (RegExp, Function) inside loops. Prefer `+` for simple string building.
