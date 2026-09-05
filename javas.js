let display = document.getElementById("display");

let buttons = document.querySelectorAll('input[type="button"]');

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.value;

        if (value == "C") {
            display.value = "";
        }

        else if (value == "=") {
            display.value = eval(display.value);
        }

        else {
            display.value = display.value + value;
        }

    });

});