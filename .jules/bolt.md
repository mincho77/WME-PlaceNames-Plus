## 2024-05-22 - RegExp Instantiation in Loops
**Learning:** `new RegExp` instantiation inside tight loops (like character iteration) causes significant performance degradation (10x slowdown).
**Action:** Always hoist static Regexps to module/global scope.

## 2024-05-22 - String Concatenation vs Array.join
**Learning:** In this environment, simple string concatenation (`+`) performs better than `Array.join('')` for building strings in loops.
**Action:** Prefer `str += part` over `arr.push(part); arr.join('')` for simple accumulations.
