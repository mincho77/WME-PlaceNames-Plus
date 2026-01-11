const { performance } = require('perf_hooks');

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

var wmepn_whiteSpaceRegex = /^[ \t\r\n\f]$/;
function wmepn_wordWrap_optimized(str, maxWidth) {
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

const longText = "This is a long text that needs to be wrapped. It contains spaces, tabs \t, and should be processed by the function multiple times to measure performance accurately. We want to see if hoisting the RegExp object makes a difference.";
const iterations = 10000;
const maxWidth = 10;

// Warmup
for (let i = 0; i < 100; i++) {
    wmepn_wordWrap_original(longText, maxWidth);
    wmepn_wordWrap_optimized(longText, maxWidth);
}

const startOriginal = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_original(longText, maxWidth);
}
const endOriginal = performance.now();

const startOptimized = performance.now();
for (let i = 0; i < iterations; i++) {
    wmepn_wordWrap_optimized(longText, maxWidth);
}
const endOptimized = performance.now();

console.log(`Original: ${(endOriginal - startOriginal).toFixed(2)}ms`);
console.log(`Optimized: ${(endOptimized - startOptimized).toFixed(2)}ms`);

const diff = (endOriginal - startOriginal) - (endOptimized - startOptimized);
console.log(`Difference: ${diff.toFixed(2)}ms`);
console.log(`Improvement: ${((diff / (endOriginal - startOriginal)) * 100).toFixed(2)}%`);
