const equalButton = document.querySelector(".equalButton");
const resultDisplay = document.querySelector(".result");
const numberButtons = document.querySelectorAll(".button");
const operatorButtons = document.querySelectorAll(".opButton");
const acButton = document.querySelector(".acButton");

let result;
let firstNum = '';
let secondNum = '';
let isSecondNum = false;
let clickedOperator = null;

numberButtons.forEach(button => {
    button.addEventListener("click",()=>{
        if(!isSecondNum){
            firstNum += button.value;
            resultDisplay.textContent =firstNum;
        }
        else{
            secondNum += button.value;
            resultDisplay.textContent =secondNum;
        }
   })
});

operatorButtons.forEach(button => {
     button.addEventListener("click",()=>{
        if(firstNum !== '' && secondNum !== ''){
            result = operate(firstNum,clickedOperator,secondNum);
            //resultDisplay.textContent = result;
            secondNum = '';
            firstNum = result;
           
        }
        isSecondNum = true;
        clickedOperator = button.value;
        resultDisplay.textContent = clickedOperator;
    })
   
});

equalButton.addEventListener("click",()=>{
    if(firstNum !== '' && secondNum !== '' && clickedOperator){
        result = operate(firstNum,clickedOperator,secondNum);
        resultDisplay.textContent = result;
    }
    else{
        alert("Cannot operate");
       
    }
    firstNum = result;
    secondNum = '';
    clickedOperator = null;
    isSecondNum = false;
});

function operate(firstNum,operator,secondNum){
    let firstNumber = Number(firstNum);
    let secondNumber = Number(secondNum);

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

acButton.addEventListener("click",()=>{
   firstNum = '';
   secondNum = '';
   clickedOperator = null;
   resultDisplay.textContent = "";
})