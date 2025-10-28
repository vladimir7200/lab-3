"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
function calculateTotal(values) {
    return values.reduce(function (sum, val) { return sum + val; }, 0);
}
function calculateAverage(values) {
    if (values.length === 0)
        return 0;
    return calculateTotal(values) / values.length;
}
function formatCurrency(amount, symbol) {
    return "".concat(amount, " ").concat(symbol);
}
function getTopValues(values, count) {
    return __spreadArray([], values, true).sort(function (a, b) { return b - a; }).slice(0, count);
}
function printSummary(values) {
    var total = calculateTotal(values);
    var average = calculateAverage(values);
    console.log("\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439: ".concat(values.length));
    console.log("\u0421\u0443\u043C\u043C\u0430: ".concat(total));
    console.log("\u0421\u0440\u0435\u0434\u043D\u0435\u0435: ".concat(average));
}
var data = [100, 500, 1000, 1500, 2000];
console.log("calculateTotal:", calculateTotal(data));
console.log("calculateAverage:", calculateAverage(data));
console.log("formatCurrency:", formatCurrency(1000, "₽"));
console.log("getTopValues:", getTopValues(data, 2));
printSummary(data);
//# sourceMappingURL=functions.js.map