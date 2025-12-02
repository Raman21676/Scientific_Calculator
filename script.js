var screen = document.querySelector('#screen');

function btn(txt) {
    screen.value += txt;
}

function backsp() {
    screen.value = screen.value.substr(0, screen.value.length - 1);
}

function clearScreen() {
    screen.value = "";
}

function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function calculate() {
    try {
        let expression = screen.value;

        // Handle Factorial: Replace number! with factorial(number)
        // Matches integers and decimals followed by !
        expression = expression.replace(/(\d+)!/g, "factorial($1)");

        // Replacements for Math functions and constants
        expression = expression.replace(/sin\(/g, 'Math.sin(');
        expression = expression.replace(/cos\(/g, 'Math.cos(');
        expression = expression.replace(/tan\(/g, 'Math.tan(');
        expression = expression.replace(/log\(/g, 'Math.log10(');
        expression = expression.replace(/ln\(/g, 'Math.log(');
        expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
        expression = expression.replace(/pi/g, 'Math.PI');
        expression = expression.replace(/e/g, 'Math.E');
        expression = expression.replace(/\^/g, '**');

        // Evaluate
        screen.value = eval(expression);
    } catch (e) {
        screen.value = "Error";
        setTimeout(() => {
            screen.value = "";
        }, 1500);
    }
}
