## 2026-01-21 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside a loop (or a function called in a loop) creates significant overhead (measured ~79% slower in this case).
**Action:** Always hoist static `RegExp` creation to the module or global scope.
