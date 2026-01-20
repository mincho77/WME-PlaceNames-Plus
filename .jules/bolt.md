## 2024-05-23 - Dynamic RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside a helper function that is called repeatedly within a loop (or nested loops) can lead to massive performance degradation (O(N*M) allocations). Hoisting the `RegExp` to module scope avoids this overhead.
**Action:** Always hoist `RegExp` objects to the highest possible scope when they are constant, especially if used in character-scanning loops.
