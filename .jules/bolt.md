## 2024-05-23 - [Regex Instantiation in Loops]
**Learning:** Instantiating `RegExp` objects inside loops (or functions called within loops) causes significant performance degradation due to recompilation overhead.
**Action:** Hoist `RegExp` objects to the highest possible scope (module/global) so they are compiled once.

## 2024-05-23 - [String Concatenation vs Array.join]
**Learning:** In this environment (Node/V8), direct string concatenation (`str + str`) was measurably faster than `[str, str].join('')` for simple concatenations in tight loops.
**Action:** Prefer `+` operator for simple string building in performance-critical sections.
