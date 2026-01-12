## 2024-05-23 - Regex Instantiation in Loops
**Learning:** Creating `new RegExp` objects inside tight loops is a massive performance killer (measured ~7x slower in `wmepn_wordWrap`).
**Action:** Always hoist regex creation to the module/global scope if the pattern is static.

## 2024-05-23 - String Concatenation vs Array.join
**Learning:** In this environment (V8/Node), simple string concatenation (`+`) was measurably faster than `[a, b].join('')` for simple joins.
**Action:** Prefer `+` for simple string building unless joining a large array of strings.
