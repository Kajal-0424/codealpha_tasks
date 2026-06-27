const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        let li = document.createElement("li");
        li.textContent = expression + " = " + result;

        historyList.prepend(li);

        display.value = result;

    }

    catch{

        display.value = "Error";

    }

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerText = "☀ Light Mode";
    }
    else{
        themeBtn.innerText = "🌙 Dark Mode";
    }

});

document.addEventListener("keydown", function(e){

    if("0123456789+-*/.%".includes(e.key)){
        appendValue(e.key);
    }

    if(e.key === "Enter"){
        calculate();
    }

    if(e.key === "Backspace"){
        deleteLast();
    }

});