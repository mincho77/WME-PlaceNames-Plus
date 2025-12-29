## 2024-05-23 - Regex Creation in Loop
**Learning:** Creating `new RegExp` inside a frequently called function (and especially inside a loop within that function) is a significant performance killer, even for simple regexes.
**Action:** Always hoist static regex definitions outside of loops and function scopes.
