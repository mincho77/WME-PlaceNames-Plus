## 2024-05-23 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside loops (especially nested ones) is a significant performance bottleneck in JavaScript.
**Action:** Always hoist static `RegExp` definitions to the module or global scope. Use benchmarks to verify the impact.
