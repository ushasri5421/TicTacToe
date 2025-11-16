let messageContainer=document.querySelector(".message-container");
let gameMessage=document.querySelector("#game-message");
let gameContainer=document.querySelector(".game-container");
let gameBoard=document.querySelector(".game-board");
let boxes=document.querySelectorAll(".game-box");
let newGameBtn=document.querySelector("#new-game");
let restartBtn=document.querySelector("#restart");



let count=0;
let turnO=true;

const winnerPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

boxes.forEach((box)=>{
   box.addEventListener("click",()=>{
    if(turnO){
        box.innerText=`O`;
        turnO=false;
    }
    else{
        box.innerText=`X`;
        turnO=true;
    }
    count++;
    box.disabled=true;

let isWinner=checkWinner();

  if(count==9 && !isWinner){
    gameDraw();
  }

   })
})

const gameDraw=()=>{
    gameMessage.innerText=`Game was Draw!!`;
    gameContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner=()=>{
    for(let pattern of winnerPattern){
        pos1Val=boxes[pattern[0]].innerText;
        pos2Val=boxes[pattern[1]].innerText;
        pos3Val=boxes[pattern[2]].innerText;
        
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
            showWinner(pos1Val);
            return true;
        }

      }
        
    }
}

const showWinner=(winner)=>{
    gameMessage.innerText=`Congrats! The winner is ${winner} `;
    messageContainer.classList.remove("hide");
    disableBoxes();
}

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const restart=()=>{
    count=0;
    turnO=true;
    enableBoxes();
    messageContainer.classList.add("hide");
}


restartBtn.addEventListener("click",restart);
newGameBtn.addEventListener("click",restart);