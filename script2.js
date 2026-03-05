let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const drawGame=()=>{
    msg.innerText="Game was draw.play again";
    msg.style.backgroundColor="#081b31";
}
const showWinner=(userWin,userchoice,compChoice)=>
{
    if(userWin){
       userScore++;
       userScorePara.innerText=userScore;
        msg.innerText=`you win! your  ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`you lose. ${compChoice} beats your  ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}
const gencompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}
const playGame=(userchoice)=>{
    console.log("user choice =",userchoice);
    //generate computer choice
    const compChoice=gencompChoice();
    console.log("computer choice =",compChoice); 
      if(userchoice===compChoice)
    {
        //Draw game
        drawGame();
    }
    else{
        let userWin=true;
        if(userchoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }else if(userchoice==="paper"){
                userWin=compChoice==="scissors"?false:true;
        }else{
            userWin=compChoice==="rock"?false:true; 
        }
      showWinner(userWin,userchoice,compChoice);
    }
};
choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",() =>{
        const userchoice=choice.getAttribute("ID");
        playGame(userchoice);
         
    });
});
// function hello{
//     console.log("Hii");
// console.log("1");
// console.log("2");
// setTimeout(()=>{
//     console.log("Hii");
//   },  500);
//   console.log("3");
//   console.log("4");
//   function sum(a,b){
//     console.log(a+b);
//   }
//   function calculator(a,b,sumCallback){
//     sumCallback(a,b);
//   }
//   calculator(1,2,sum);
//   console.log("Sum");
//   for(let i=0;i<5;i++)
//   {
//     let str="";
//     for(let j=0;i<5;j++)
//     {
//       str=str+j;
//     }
//     console.log(i,str);
//   }
// }