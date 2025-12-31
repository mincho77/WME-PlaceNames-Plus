## 2025-12-31 - [Regex Instantiation & DOM Access]
**Learning:** Re-instantiating RegExp objects inside tight loops (especially character-scanning loops) destroys performance (measured 3.8x slowdown). Similarly, uncached DOM access inside loops adds significant overhead.
**Action:** Always hoist RegExp definitions to module scope if they don't depend on loop variables. Cache DOM queries before entering loops.
