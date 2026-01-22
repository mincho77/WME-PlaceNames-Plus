## 2024-05-22 - Regex Instantiation in Loops
**Learning:** Instantiating `new RegExp()` inside a tight loop (even indirectly via helper function) caused a 6x slowdown.
**Action:** Always hoist static regexes to module/global scope.
