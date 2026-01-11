## 2024-05-22 - Dynamic RegExp Instantiation in Loops
**Learning:** Creating `new RegExp` objects inside a loop (or a function called in a loop) is extremely expensive, even if the pattern is constant.
**Action:** Always hoist constant regex patterns to the module or global scope to be instantiated only once.
