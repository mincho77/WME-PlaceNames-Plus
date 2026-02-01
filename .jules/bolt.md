## 2025-02-12 - RegExp Instantiation in Loops
**Learning:** Creating a new `RegExp` object inside a loop (especially a nested one) is significantly slower than reusing a single instance, even for simple patterns.
**Action:** Always hoist static `RegExp` definitions to the module/file scope.
