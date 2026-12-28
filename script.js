const calButton = document.querySelectorAll("button")
const expression = document.querySelector(".expression")
const result = document.querySelector(".result")

calButton.forEach((btn) => {
    btn.addEventListener("click", function (button) {
        const press = button.target.textContent.trim()
        if (expression.textContent === "0" && !isNaN(press)) {
            expression.textContent = press
        } else {
            if (press === "AC") {
                expression.textContent = "0"
                result.textContent = "=0"
            } else if (press === "⇄") {
                if (expression.textContent[0] == "-") {
                    expression.textContent = expression.textContent.slice(1)
                } else if (!isNaN(expression.textContent)) {
                    expression.textContent = "-" + expression.textContent
                }
            } else if (press === "⌫" && expression.textContent.length > 1) {
                expression.textContent = expression.textContent.slice(0, -1)
            } else if (press == "=") {
                const expr = expression.textContent
                    .replaceAll("÷", "/")
                    .replaceAll("−", "-")
                    .replaceAll("×", "*")
                result.textContent = "=" + Function("return " + expr)()
            } else if (press == "%") {
                const expr = expression.textContent
                    .replaceAll("÷", "/")
                    .replaceAll("−", "-")
                    .replaceAll("×", "*")
                result.textContent = "=" + Function("return " + expr)() / 100
            } else if (press !== "⌫") {
                expression.textContent += press
            }
        }
    })
})
