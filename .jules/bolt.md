## 2026-02-05 - RegExp Instantiation in Loops
**Learning:** Instantiating `RegExp` objects inside a tight loop (like in `wmepn_wordWrap`) caused significant performance degradation (over 6x slower).
**Action:** Always hoist `RegExp` to the module or global scope if they are static.

## 2026-02-05 - Aggressive Word Wrapping Logic
**Learning:** The `wmepn_wordWrap` function aggressively splits text at the last available whitespace within `maxWidth`, even if the remaining text would fit within `maxWidth`. This creates a "staircase" effect for text that could otherwise flow on one line.
**Action:** Be aware of this behavior when modifying text rendering; do not assume standard word-wrap behavior.
