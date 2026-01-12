
const { performance } = require('perf_hooks');

// Original function
function wmepn_wordWrap_original(str, maxWidth) {
    function testWhite(x) {
        var white = new RegExp(/^[ \t\r\n\f]$/); // We are not using \s because it matches non-breaking space too
        return white.test(x.charAt(0));
    }

    var newLineStr = "\n";
    var done = false;
    var res = '';
    do {
        var found = false;
        // Inserts new line at first whitespace of the line
        for (var i = maxWidth - 1; i >= 0; i--) {
            if (testWhite(str.charAt(i))) {
                res = res + [str.slice(0, i), newLineStr].join('');
                str = str.slice(i + 1);
                found = true;
                break;
            }
        }
        // Inserts new line at maxWidth position, the word is too long to wrap
        if (!found && str.length > maxWidth) {
            res += [str.slice(0, maxWidth), newLineStr].join('');
            str = str.slice(maxWidth);
        }

        if (str.length <= maxWidth)
        {
            res = res + str;
            done = true;
        }
    } while (!done);

    return res;
}

// Optimized function
// Pre-compile regex
var wmepn_whiteSpaceRegex = /^[ \t\r\n\f]$/;

function wmepn_wordWrap_optimized(str, maxWidth) {
    function testWhite(x) {
        // Use the pre-compiled regex
        return wmepn_whiteSpaceRegex.test(x.charAt(0));
    }

    var newLineStr = "\n";
    var done = false;
    var res = '';
    do {
        var found = false;
        // Inserts new line at first whitespace of the line
        for (var i = maxWidth - 1; i >= 0; i--) {
            if (testWhite(str.charAt(i))) {
                // Optimize string concatenation
                res = res + str.slice(0, i) + newLineStr;
                str = str.slice(i + 1);
                found = true;
                break;
            }
        }
        // Inserts new line at maxWidth position, the word is too long to wrap
        if (!found && str.length > maxWidth) {
             // Optimize string concatenation
            res += str.slice(0, maxWidth) + newLineStr;
            str = str.slice(maxWidth);
        }

        if (str.length <= maxWidth)
        {
            res = res + str;
            done = true;
        }
    } while (!done);

    return res;
}

// Test data
const sampleText = "This is a very long text that needs to be wrapped properly because it is too long for a single line and we want to test performance of the wrapping function.";
const maxWidth = 10;
const iterations = 10000;

// Warmup
for (let i = 0; i < 100; i++) {
    wmepn_wordWrap_original(sampleText, maxWidth);
    wmepn_wordWrap_optimized(sampleText, maxWidth);
}

// Measure Original
const startOriginal = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_original(sampleText, maxWidth);
}
const endOriginal = performance.now();
const timeOriginal = endOriginal - startOriginal;

// Measure Optimized
const startOptimized = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_optimized(sampleText, maxWidth);
}
const endOptimized = performance.now();
const timeOptimized = endOptimized - startOptimized;

// Verification
const originalResult = wmepn_wordWrap_original(sampleText, maxWidth);
const optimizedResult = wmepn_wordWrap_optimized(sampleText, maxWidth);

if (originalResult !== optimizedResult) {
    console.error("Optimized function produces different result!");
    console.log("Original:", originalResult);
    console.log("Optimized:", optimizedResult);
} else {
    console.log("Results match!");
}

console.log(`Original Time: ${timeOriginal.toFixed(2)}ms`);
console.log(`Optimized Time: ${timeOptimized.toFixed(2)}ms`);
console.log(`Improvement: ${(timeOriginal / timeOptimized).toFixed(2)}x faster`);
