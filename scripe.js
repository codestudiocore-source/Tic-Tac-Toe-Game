let boxes=document.querySelectorAll(".box");
let Resetbtn=document.querySelector("#Reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcointaner=document.querySelector(".msg-cointaner");
let msg=document.querySelector("#msg");

let turn0=true;          //playerX,playerO
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const Resetgame=()=>{
    turn0=true;
    enableableboxes();
    msgcointaner.classList.add("hide");
    
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0===true){           //playerO
            box.innerText="O";
            turn0=false;
       }
        else{        //palayer X
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        checkwinner();

        {
        if(box.innerText==="X"){
            box.style.color="pink"; //
        }
        else if(box.innerText==="O"){
            box.style.color="purple";
        }

    }

    });
});


const disableboxes=()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}
const enableableboxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}


const showwinner=(winner)=>{
 msg.innerText=`Congratulation, winner is ${winner}`;
 msgcointaner.classList.remove("hide");
 disableboxes();
 
}




const checkwinner=()=>{
    for(let pattern of winpatterns){
    let position1=boxes[pattern[0]].innerText;
    let position2=boxes[pattern[1]].innerText;
    let position3=boxes[pattern[2]].innerText;

      if(position1 !="" && position2 !="" && position3 !="" ){
        if(position1===position2 && position2===position3){
            showwinner(position1);
        }
    }
    }
  
};

newgamebtn.addEventListener("click",Resetgame);
Resetbtn.addEventListener("click",Resetgame);