document.getElementById('calcBtn').addEventListener('click', function() {
    // Inputs lena
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;
    const display = document.getElementById('resultDisplay');

    // Validation
    if (isNaN(n1) || isNaN(n2)) {
        display.innerText = "Error: Input Numbers";
        display.style.color = "#ff4757";
        return;
    }

    let res = 0;

    // Calculation logic
    switch (op) {
        case 'add':
            res = n1 + n2;
            break;
        case 'sub':
            res = n1 - n2;
            break;
        case 'mul':
            res = n1 * n2;
            break;
        case 'div':
            res = n2 !== 0 ? (n1 / n2).toFixed(2) : "Can't Divide by 0";
            break;
        default:
            res = "Invalid";
    }

    // Result show karna
    display.innerText = res;
    display.style.color = "#00ffcc";
});