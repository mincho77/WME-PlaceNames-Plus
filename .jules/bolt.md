## 2026-02-06 - Regex Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside a tight loop (like character-by-character processing) causes significant overhead due to object creation and compilation. In `wmepn_wordWrap`, this pattern was causing a ~7x performance penalty.
**Action:** Always hoist `RegExp` definitions to the highest possible scope (module/global) so they are created once and reused.
