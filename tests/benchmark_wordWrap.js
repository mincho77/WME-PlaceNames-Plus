
const { performance } = require('perf_hooks');

// Original function
function wmepn_wordWrap_Original(str, maxWidth) {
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
var wmepn_whiteSpaceRegex = /^[ \t\r\n\f]$/;

function wmepn_wordWrap_Optimized(str, maxWidth) {
    function testWhite(x) {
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
                // Optimized string concatenation
                res += str.slice(0, i) + newLineStr;
                str = str.slice(i + 1);
                found = true;
                break;
            }
        }
        // Inserts new line at maxWidth position, the word is too long to wrap
        if (!found && str.length > maxWidth) {
            // Optimized string concatenation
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

// Test cases
const testStrings = [
    "Short string",
    "A very long string that should be wrapped because it exceeds the maximum width specified in the function call.",
    "WordWithNoSpacesThatIsLongerThanMaxWidthSoItMustBeForcedSplit",
    "String with   multiple    spaces",
    "String\nwith\nnewlines"
];
const maxWidth = 10;

console.log("Verifying correctness...");
for (const s of testStrings) {
    const original = wmepn_wordWrap_Original(s, maxWidth);
    const optimized = wmepn_wordWrap_Optimized(s, maxWidth);
    if (original !== optimized) {
        console.error("MISMATCH!");
        console.error("Input:", s);
        console.error("Original:", JSON.stringify(original));
        console.error("Optimized:", JSON.stringify(optimized));
        process.exit(1);
    }
}
console.log("Correctness verified.");

// Benchmark
const iterations = 10000;
const longString = "This is a reasonably long string that will be used for benchmarking the word wrap function. It contains multiple words and spaces to trigger the wrapping logic frequently. " + "Repeat ".repeat(50);

console.log(`Running benchmark with ${iterations} iterations...`);

const startOriginal = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_Original(longString, 20);
}
const endOriginal = performance.now();
const timeOriginal = endOriginal - startOriginal;

const startOptimized = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_Optimized(longString, 20);
}
const endOptimized = performance.now();
const timeOptimized = endOptimized - startOptimized;

console.log(`Original time: ${timeOriginal.toFixed(2)}ms`);
console.log(`Optimized time: ${timeOptimized.toFixed(2)}ms`);
console.log(`Improvement: ${(timeOriginal / timeOptimized).toFixed(2)}x faster`);
