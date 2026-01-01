## 2024-05-23 - Dynamic RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside tight loops (especially nested ones) causes significant performance degradation due to repeated object creation and compilation overhead.
**Action:** Always hoist static `RegExp` definitions to the module/global scope. If the regex depends on variables, hoist it as far up as possible (outside the innermost loop).
