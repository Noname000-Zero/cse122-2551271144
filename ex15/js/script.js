(() => {
  const expressionBox = document.getElementById("expression"),
    resultBox = document.getElementById("result");
  let expression = "",
    finished = false,
    failed = false;
  function paint() {
    expressionBox.textContent = expression
      .replaceAll("*", "×")
      .replaceAll("/", "÷")
      .replaceAll("-", "−");
  }
  function reset() {
    expression = "";
    finished = false;
    failed = false;
    resultBox.classList.remove("error");
    resultBox.textContent = "0";
    paint();
  }
  function calculate(source) {
    let pos = 0;
    const space = () => {
      while (source[pos] === " ") pos++;
    };
    function primary() {
      space();
      if (source[pos] === "(") {
        pos++;
        const value = sum();
        space();
        if (source[pos] !== ")") throw Error("Thiếu dấu đóng ngoặc.");
        pos++;
        return value;
      }
      const match = source
        .slice(pos)
        .match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
      if (!match) throw Error("Biểu thức chưa hợp lệ.");
      pos += match[0].length;
      return Number(match[0]);
    }
    function unary() {
      space();
      if (source[pos] === "+") {
        pos++;
        return unary();
      }
      if (source[pos] === "-") {
        pos++;
        return -unary();
      }
      return primary();
    }
    function product() {
      let value = unary();
      while (true) {
        space();
        const op = source[pos];
        if (!["*", "/", "%"].includes(op)) break;
        pos++;
        const right = unary();
        if ((op === "/" || op === "%") && right === 0)
          throw Error("Không thể chia cho 0.");
        value =
          op === "*"
            ? value * right
            : op === "/"
              ? value / right
              : value % right;
      }
      return value;
    }
    function sum() {
      let value = product();
      while (true) {
        space();
        const op = source[pos];
        if (op !== "+" && op !== "-") break;
        pos++;
        const right = product();
        value = op === "+" ? value + right : value - right;
      }
      return value;
    }
    if (source.length > 200) throw Error("Biểu thức quá dài.");
    const value = sum();
    space();
    if (pos !== source.length) throw Error("Biểu thức chưa hợp lệ.");
    if (!Number.isFinite(value)) throw Error("Kết quả vượt giới hạn.");
    return Number(value.toPrecision(12));
  }
  function press(key) {
    if (key === "C") {
      reset();
      return;
    }
    if (key === "Backspace") {
      if (finished || failed) {
        reset();
        return;
      }
      expression = expression.slice(0, -1);
      paint();
      return;
    }
    if (key === "=") {
      if (!expression) return;
      try {
        const result = calculate(expression);
        resultBox.textContent = String(result);
        resultBox.classList.remove("error");
        finished = true;
        failed = false;
      } catch (error) {
        resultBox.textContent = error.message;
        resultBox.classList.add("error");
        failed = true;
        finished = false;
      }
      return;
    }
    key = key === "×" ? "*" : key === "÷" ? "/" : key === "−" ? "-" : key;
    if (key === "( )") {
      const open = (expression.match(/\(/g) || []).length,
        close = (expression.match(/\)/g) || []).length;
      key = open > close && /[\d)]$/.test(expression) ? ")" : "(";
    }
    if (!/^[\d.+*/%()-]$/.test(key)) return;
    if (failed) reset();
    if (finished) {
      if (/[+*/%-]/.test(key)) expression = resultBox.textContent;
      else expression = "";
      finished = false;
    }
    if (expression.length >= 200) return;
    if (key === ".") {
      const last = expression.split(/[+*/%()-]/).pop();
      if (last.includes(".")) return;
      if (!last) expression += "0";
    }
    if (key === "(" && /[\d)]$/.test(expression)) expression += "*";
    if (/[\d.]/.test(key) && expression.endsWith(")")) expression += "*";
    if (key === ")") {
      const opens = (expression.match(/\(/g) || []).length,
        closes = (expression.match(/\)/g) || []).length;
      if (opens <= closes || !/[\d)]$/.test(expression)) return;
    }
    if (/[+*/%]/.test(key)) {
      if (!expression) return;
      if (/[+*/%-]$/.test(expression)) expression = expression.slice(0, -1);
    }
    expression += key;
    paint();
  }
  for (const button of document.querySelectorAll("[data-key]"))
    button.addEventListener("click", () => press(button.dataset.key));
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (
      event.target.closest("button") &&
      (event.key === "Enter" || event.key === " ")
    )
      return;
    const key =
      event.key === "Enter" || event.key === "="
        ? "="
        : event.key === "Escape" ||
            event.key === "Delete" ||
            event.key.toLowerCase() === "c"
          ? "C"
          : event.key;
    if (/^[\d.+*/%()-]$/.test(key) || ["=", "C", "Backspace"].includes(key)) {
      event.preventDefault();
      press(key);
    }
  });
  reset();
})();
