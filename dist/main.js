"use strict";
var book = {
    name: "Война и мир",
    isbn: "978-5-699-12014-7",
    number: 1
};
var content = document.getElementById("content");
if (content) {
    content.textContent = "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043D\u0438\u0433\u0438: ".concat(book.name, ", ISBN: ").concat(book.isbn, ", Nubmer: ").concat(book.number);
}
//# sourceMappingURL=main.js.map