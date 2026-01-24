## 2024-05-23 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (especially nested ones) is a major performance killer in JS.
**Action:** Always hoist static regex patterns to the highest possible scope (module or global) to allow the engine to compile them once.
