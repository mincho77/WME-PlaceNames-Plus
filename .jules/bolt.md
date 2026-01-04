## 2024-05-23 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside a loop (especially nested loops) is a massive performance killer (10x slowdown).
**Action:** Always hoist static Regexps to module/global scope or use a closure to initialize them once.
