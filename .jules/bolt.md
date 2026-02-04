## 2024-05-22 - Regex Instantiation in Loops
**Learning:** Creating `new RegExp()` inside a frequently called function (and especially inside a loop within that function) is a massive performance killer. In `wmepn_wordWrap`, a regex was being re-created for every character check.
**Action:** Always hoist constant Regular Expressions to the module/global scope. Measured ~10x-14x performance improvement by doing so.
