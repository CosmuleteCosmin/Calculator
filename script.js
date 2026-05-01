function add(a, b){
    return a + b;
}

function substract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return Number((a / b).toFixed(5));
}

let number1 = 0;
let number2 = 0;
let operator = "";

function operate(number1, number2, operator){
    switch(operator){
        case "+":
            return add(number1, number2);
        case "-":
            return substract(number1, number2);
        case "*":
            return multiply(number1, number2);
        case "/":
            return divide(number1, number2);
    }
}

const buttons = document.querySelectorAll("button");
const display = document.querySelector(".display");
buttons.forEach(button => {
    button.addEventListener("click", () =>{
        const value = button.id;

        if(value == "clear"){
            number1 = 0;
            number2 = 0;
            operator = "";
            display.textContent="0";
        }
        else if (value === "backspace") {
            if (operator === "") {
                number1 = number1.toString().slice(0, -1);
                if (number1 === "") number1 = 0;
                display.textContent = number1;
            } else {
                number2 = number2.toString().slice(0, -1);
                if (number2 === "") number2 = 0;
                display.textContent = number2;
            }
        }
        else if(["+", "-", "/", "*"].includes(value)){
            if(number1 != 0 && number2 != 0)
            {
                    number1 = operate(Number(number1), Number(number2), operator);
                    display.textContent = number1;
            }
            operator = value;
            number2 = 0;
        }
        else if(value === "="){
            number1 = operate(Number(number1), Number(number2), operator);
                    display.textContent = number1;
            operator = "";
            number2 = 0;
        }
        else if(operator !== ""){
            if(number2 === 0){
                number2 = value;
            } 
            else{
                number2 += value;
            }
            display.textContent = number2;
        }
        else{
            if(number1 === 0){
                number1 = value;
            } 
            else{
                number1 += value;
            }
            display.textContent = number1;
        }

        
    });
});