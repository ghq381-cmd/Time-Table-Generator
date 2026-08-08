let input = document.querySelector("#form-1");
let tableLength = document.querySelector("#form-2");
let para = document.querySelector("#output");


function myFunction(event){
    event.preventDefault();

    let tableOf = Number(input.value);
    let tableLen = Number(tableLength.value)

    para.innerHTML = "";
    
    for(let i = 1; i <= tableLen; i++){
       para.innerHTML += `${tableOf} x ${i} = ${tableOf * i} <br>`;
    }
        
    }

    function myFunction2(){
      para.innerHTML = "";
    }