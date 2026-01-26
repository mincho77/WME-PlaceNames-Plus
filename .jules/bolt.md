## 2025-02-18 - RegExp Instantiation in Loops
**Learning:** Instantiating `new RegExp` inside a tight loop (e.g., for character checking) caused an 88% performance degradation in `wmepn_wordWrap`.
**Action:** Always hoist static RegExp objects to module/global scope.
