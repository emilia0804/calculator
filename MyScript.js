const equalButton = document.querySelector(".equalButton");
const resultDisplay = document.querySelector(".result");
const numberButtons = document.querySelectorAll(".button");
const operatorButtons = document.querySelectorAll(".opButton");
const acButton = document.querySelector(".acButton");
const dotButton = document.querySelector(".dotButton");
const delButton = document.querySelector(".delButton");

let result;
let firstNum = '';
let secondNum = '';
let isSecondNum = false;
let clickedOperator = null;
let decimalIsSet = 0;


numberButtons.forEach(button => {
    button.addEventListener("click",()=>{
        if(!isSecondNum){
            firstNum += button.value;   // concat strings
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
            result = operate(firstNum,clickedOperator,secondNum).toFixed(5);
            //resultDisplay.textContent = result;
            secondNum = '';
            firstNum = result;
           
        }

        dotButton.disabled = false;
        isSecondNum = true;
        clickedOperator = button.value;
        resultDisplay.textContent = clickedOperator;
    })
});

equalButton.addEventListener("click",()=>{
    if(firstNum !== '' && secondNum !== '' && clickedOperator){
        result = operate(firstNum,clickedOperator,secondNum);
        result = formatResult(result);
        resultDisplay.textContent = result;
    }
    else{
        alert("Cannot operate");
        reset();    
    }
    firstNum = '';
    secondNum = '';
    clickedOperator = null;
    isSecondNum = false;
});

acButton.addEventListener("click",()=>{
    dotButton.disabled = false;
   reset();
})

function operate(firstNum,operator,secondNum){
    let firstNumber = Number(firstNum);
    let secondNumber = Number(secondNum);

    switch(operator){
        case "%":
            if(secondNum == 0){
                alert("Can't divide by 0!");
                reset();
            }
            else{
                return firstNumber % secondNumber;
            }
            break;

        case "/":
            if(secondNum == 0){
                alert("Can't divide by 0!");
                reset();
            }
            else{
                return firstNumber / secondNumber;
            }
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
            reset();
    } 
}

function reset(){
    firstNum = '';
    secondNum = '';
    clickedOperator = null;
    resultDisplay.textContent = "";
}

function formatResult(num){
    return parseFloat(num.toFixed(8)); // round to 8 decimals, remove trailing zeros
}