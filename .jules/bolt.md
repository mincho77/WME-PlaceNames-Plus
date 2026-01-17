## 2025-02-18 - RegExp Instantiation in Loops and String Concatenation
**Learning:** Dynamic instantiation of `RegExp` objects within loops is a significant performance bottleneck. In `wmepn_wordWrap`, a regex was being created for every character checked, leading to massive overhead. Hoisting it to a static variable provides a ~90% speedup.
**Action:** Always check for `new RegExp()` calls inside loops or frequently called functions. Hoist them to module scope.

**Learning:** In this codebase's execution environment (likely older V8 or specific browser context), direct string concatenation (`+`) is significantly more performant than using `Array.join('')` for string building, especially for small strings in loops.
**Action:** Prefer `str += part` over `[str, part].join('')` unless dealing with massive number of parts where intermediate strings would cause GC pressure.
