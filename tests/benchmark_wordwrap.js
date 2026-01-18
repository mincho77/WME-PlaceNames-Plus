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

// Optimized Regex function
var wmepn_whiteSpaceRegex = /^[ \t\r\n\f]$/;
function wmepn_wordWrap_optimized_regex(str, maxWidth) {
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

// Optimized Regex + String Concat function
function wmepn_wordWrap_fully_optimized(str, maxWidth) {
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
                res = res + str.slice(0, i) + newLineStr;
                str = str.slice(i + 1);
                found = true;
                break;
            }
        }
        // Inserts new line at maxWidth position, the word is too long to wrap
        if (!found && str.length > maxWidth) {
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

// Benchmark
const iterations = 10000;
const longString = "This is a very long string that needs to be wrapped multiple times to test the performance of the word wrap function accurately. It should contain spaces and other characters that might trigger the regex check repeatedly.";

console.log("Running benchmark...");

const startOriginal = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_original(longString, 20);
}
const endOriginal = performance.now();

const startOptimizedRegex = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_optimized_regex(longString, 20);
}
const endOptimizedRegex = performance.now();

const startFullyOptimized = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_fully_optimized(longString, 20);
}
const endFullyOptimized = performance.now();

console.log(`Original: ${(endOriginal - startOriginal).toFixed(3)}ms`);
console.log(`Optimized Regex: ${(endOptimizedRegex - startOptimizedRegex).toFixed(3)}ms`);
console.log(`Fully Optimized: ${(endFullyOptimized - startFullyOptimized).toFixed(3)}ms`);
