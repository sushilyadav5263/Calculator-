
// 1. Get the display element
const display = document.getElementById('display');
// 2. Get all buttons
const buttons = document.querySelectorAll('button');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const value = btn.innerText;

        if (value === 'C') {
            // Clear the display
            display.value = '';
        } 
        else if (value === '=') {
            try {
                // eval() calculates the string (e.g., "5+5" becomes 10)
                // We use replace to handle the 'x' if you used it for multiplication
                let result = eval(display.value.replace('x', '*'));
                display.value = result;
            } catch {
                display.value = "Error";
            }
        } 
        else if (value === '+/-') {
            // Multiply by -1 to toggle negative/positive
            display.value = display.value * -1;
        }
        else if (value === '1/X') {
            display.value = 1 / parseFloat(display.value);
        }
        else {
            // Append the button value to the display
            display.value += value;
        }
    });
});
