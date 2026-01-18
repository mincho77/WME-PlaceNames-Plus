## 2025-02-18 - Dynamic Regex Instantiation Bottleneck
**Learning:** Instantiating `RegExp` objects inside tight loops or frequently called functions is a massive bottleneck in this environment. Hoisting them to module scope combined with direct string concatenation yielded an ~80% speedup in `wmepn_wordWrap`.
**Action:** Always hoist `RegExp` definitions to the top-level scope. Prefer direct string concatenation over `Array.join('')` for simple string building in this legacy ES5 context.
