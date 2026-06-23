const display = document.getElementById("display");

function appendToDisplay(value) {
    console.log("Button clicked:", value);

    try {
        if (display.value === "0" || display.value === "Error") {
            display.value = value;
        } else {
            display.value += value;
        }

        console.log("After:", display.value);

    } catch (error) {
        console.log("Error:", error);
    }
}

function clearDisplay() {
    console.log("Clear button clicked");
    display.value = "0";
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);
        if (isFinite(result)){
            display.value = result;
        } else {
            display.value = "Error";
        }
    } catch (error) {
        display.value = "Error";
    }
}