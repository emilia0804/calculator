const equalButton = document.querySelector(".equalButton");
const resultDisplay = document.querySelector(".result");
const numberButtons = document.querySelectorAll(".button");
const operatorButtons = document.querySelectorAll(".opButton");

let result;
let firstNum = '';
let secondNum = '';
let isSecondNum = false;

numberButtons.forEach(button => {
    button.addEventListener("click",()=>{
        if(!isSecondNum){
            firstNum = button.value;
            resultDisplay.textContent +=firstNum;
        }
        else{
            secondNum = button.value;
            resultDisplay.textContent +=secondNum;
        }
   })
});

let clickedOperator;
operatorButtons.forEach(button => {
    button.addEventListener("click",()=>{
        isSecondNum = true;
        clickedOperator = button.value;
        resultDisplay.textContent += " "+clickedOperator;
    })
});

equalButton.addEventListener("click",()=>{
    const firstNumber = Number(firstNum);
    const secondNumber = Number(secondNum);
    const result = operate(firstNumber,clickedOperator,secondNumber);
    resultDisplay.textContent = result;

});

function operate(firstNumber,operator,secondNumber){
    
    switch(operator){
        case "%":
            return firstNumber % secondNumber;
            break;

        case "/":
            return firstNumber / secondNumber;
            break;
            
        case "x":
            return firstNumber * secondNumber;
            break;

        case "-":
            return firstNumber - secondNumber;
            break;

        case "+":
            return firstNumber + secondNumber;
            break;

        default:
            alert("There's no operator to perform calculations");
    }
}