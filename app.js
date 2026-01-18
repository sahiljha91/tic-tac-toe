let boxes=document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset");
let newgame=document.querySelector(".new");
let winning=document.querySelector(".winner");
const mywin=document.querySelector(".win");
const mydraw=document.querySelector(".draw");
let turnO= true;

const winPatterns= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const disableBoxes=() =>{
    for(let box of boxes){
        box.disabled=true;
    }
  };
  const enableBoxes=() =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
  };
boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
       if(turnO){
         box.innerText='O';
         turnO=false;
        
       }
       else{
        box.innerText="X";
        turnO= true;
       }
       box.disabled=true;
       check();
    })
});
let count=0;
let pos1value;
let pos2value;
let pos3value;
const check=()=>{
    for(let pattern of winPatterns){
        pos1value= boxes[pattern[0]].innerText;
     pos2value= boxes[pattern[1]].innerText;
         pos3value= boxes[pattern[2]].innerText;
       
        if(pos1value!=""&& pos2value!=""&& pos3value!=""){
           
            if(pos1value== pos2value && pos2value == pos3value){
                
                mywin.style.visibility='visible';
                winning.innerText=`Congratulation, winner is ${pos1value}`;
              
                disableBoxes();
                return;
            }  
        }
    }
    count++;
    console.log(count);
    if((count==9) && (pos1value!= pos2value || pos2value != pos3value)){
        
        mydraw.style.visibility='visible';  
         disableBoxes();
          }
        }
    const resetgame=()=>{
        turnO=true;
        count=0;
        enableBoxes();
        mywin.style.visibility='hidden';
        mydraw.style.visibility='hidden'; 
    }
  newgame.addEventListener("click",resetgame);
  resetBtn.addEventListener("click",resetgame);