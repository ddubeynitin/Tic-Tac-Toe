const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const newGameaBtn = document.getElementById("newGameBtn");
const lblPlayersTurn = document.getElementById("labelofPlayersTurn");
 
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");
const btn7 = document.getElementById("btn7");
const btn8 = document.getElementById("btn8");
const btn9 = document.getElementById("btn9");

const txtbx1 = document.getElementById("txtbx1");
const txtbx2 = document.getElementById("txtbx2");

const startBox = document.querySelector(".startBox");
const tossBox = document.querySelector(".tossBox");

const tossBtn = document.getElementById("tossBtn");
const tossBoxNext = document.querySelector(".tossBoxNext");
const headTossBtn = document.getElementById("headTossBtn");
const tailTossBtn = document.getElementById("tailTossBtn");

const winnerBoard = document.querySelector(".winnerBoard");
const winnerBoardCloseBtn = document.getElementById("winnerBoardCloseBtn");
const winnerName = document.getElementById("winnerName");
let playerTurn; // true for player1 and false for player 2

let player1 = "";
let player2 = "";


// random toss choice between 0 and 1
// 0 for Heads, 1 for Tails


tossBtn.addEventListener("click", () => {
    tossBox.classList.add('d-none');
    tossBoxNext.classList.remove('d-none');
});


headTossBtn.addEventListener("click", () => {
    const tossChoice = Math.random()*10 < 5 ? "Heads" : "Tails";
    tossBoxNext.classList.add('d-none');
    console.log(`Toss Result: ${tossChoice}`);
    if (tossChoice === "Heads") {
        playerTurn = true;
        lblPlayersTurn.innerText = `${txtbx1.value} Turn`;
        alert(`${txtbx1.value} You won the toss! You can start first.`);
    } else {
        playerTurn = false;
        lblPlayersTurn.innerText = `${txtbx2.value} Turn`;
        alert(`${txtbx1.value} You lost the toss! ${txtbx2.value} starts first.`);
    }
    
});

tailTossBtn.addEventListener("click", () => {
    const tossChoice = Math.random()*10 < 5 ? "Heads" : "Tails";
    tossBoxNext.classList.add('d-none');
    console.log(`Toss Result: ${tossChoice}`);
    if (tossChoice === "Tails") {
        playerTurn = true;
        lblPlayersTurn.innerText = `${txtbx1.value} Turn`;
        alert(`${txtbx1.value} You won the toss! You can start first.`);
    } else {
        playerTurn = false;
        lblPlayersTurn.innerText = `${txtbx2.value} Turn`;
        alert(`${txtbx1.value} You lost the toss! ${txtbx2.value} starts first.`);
    }
    
});



startBtn.addEventListener("click", () => {
    if (txtbx1.value.trim() === "" || txtbx2.value.trim() === "") {
        player1 = "Player 1";
        player2 = "Player 2";
    }else if (txtbx1.value.trim() === txtbx2.value.trim()) {
        alert("Player names cannot be the same!");
        return;
    }else{
        player1 = txtbx1.value.trim();
        player2 = txtbx2.value.trim();
    }
    
    alert(`Game Start! \n Player 1: ${player1} \n Player 2: ${player2}`);

    startBox.classList.add('d-none');
    tossBox.classList.remove('d-none')
});

restartBtn.addEventListener("click", () => {

    btn1.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn2.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn3.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn4.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn5.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn6.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn7.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn8.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn9.classList.remove('btn-outline-primary', 'btn-outline-warning');

    
    btn1.innerText = "";
    btn2.innerText = "";
    btn3.innerText = "";
    btn4.innerText = "";
    btn5.innerText = "";
    btn6.innerText = "";
    btn7.innerText = "";
    btn8.innerText = "";
    btn9.innerText = "";
 
    btn1.disabled = false;
    btn2.disabled = false;
    btn3.disabled = false;
    btn4.disabled = false;
    btn5.disabled = false;
    btn6.disabled = false;
    btn7.disabled = false;
    btn8.disabled = false;
    btn9.disabled = false;
    lblPlayersTurn.innerText = "Start the Game!";
    alert("Game Restarted!");
});

newGameaBtn.addEventListener("click", () => {

    btn1.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn2.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn3.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn4.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn5.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn6.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn7.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn8.classList.remove('btn-outline-primary', 'btn-outline-warning');
    btn9.classList.remove('btn-outline-primary', 'btn-outline-warning');

    
    btn1.innerText = "";
    btn2.innerText = "";
    btn3.innerText = "";
    btn4.innerText = "";
    btn5.innerText = "";
    btn6.innerText = "";
    btn7.innerText = "";
    btn8.innerText = "";
    btn9.innerText = "";
 
    btn1.disabled = false;
    btn2.disabled = false;
    btn3.disabled = false;
    btn4.disabled = false;
    btn5.disabled = false;
    btn6.disabled = false;
    btn7.disabled = false;
    btn8.disabled = false;
    btn9.disabled = false;

    startBox.classList.remove('d-none');
    

});


function winChecker(){
    const btns = [btn1, btn2, btn3, btn4, btn5, btn6, btn7, btn8, btn9];
    const winPatterns = [
        [btn1, btn2, btn3],
        [btn4, btn5, btn6],
        [btn7, btn8, btn9],
        [btn1, btn4, btn7],
        [btn2, btn5, btn8],
        [btn3, btn6, btn9],
        [btn1, btn5, btn9],
        [btn3, btn5, btn7]
    ];

    for (const pattern of winPatterns) {
        if (pattern[0].innerText && pattern[0].innerText === pattern[1].innerText && pattern[0].innerText === pattern[2].innerText) {
           
            if(pattern[0].innerText === "X"){
                winnerBoard.classList.remove('d-none');
                winnerName.innerText = `Winner ' ${txtbx1.value} ' `;
            }else if(pattern[0].innerText === "O"){
                winnerBoard.classList.remove('d-none');
                winnerName.innerText = `Winner ' ${txtbx2.value} ' `;
            }
            return;
        }
    }

    if (btns.every(btn => btn.innerText !== "")) {
        alert("It's a draw!");
    }
}

function performOperationOnClickBtn( btnName ){
    if(playerTurn == true){
        lblPlayersTurn.innerText = `${txtbx1.value} Turn`;
        btnName.innerText = "X";
        btnName.classList.add('btn-outline-primary');
        btnName.disabled = true;
        lblPlayersTurn.innerText = `${txtbx2.value} Turn`;
        return playerTurn = false; // false for player 2 turn
    }else{
        lblPlayersTurn.innerText = `${txtbx2.value} Turn`;
        btnName.classList.add('btn-outline-warning');
        btnName.innerText = "O";
        btnName.disabled = true;
        lblPlayersTurn.innerText = `${txtbx1.value} Turn`; // ture for player 1 turn
        return playerTurn = true;
    }
}


btn1.addEventListener("click",()=>{
    performOperationOnClickBtn(btn1);
    setTimeout(() => {
        winChecker();
    }, 500);
});

btn2.addEventListener("click",()=>{
    performOperationOnClickBtn(btn2);
   setTimeout(() => {
        winChecker();
    }, 500);
});

btn3.addEventListener("click",()=>{
    performOperationOnClickBtn(btn3);
   setTimeout(() => {
        winChecker();
    }, 500);
});

btn4.addEventListener("click",()=>{
    performOperationOnClickBtn(btn4);
    setTimeout(() => {
        winChecker();
    }, 500);
});

btn5.addEventListener("click",()=>{
    performOperationOnClickBtn(btn5);
   setTimeout(() => {
        winChecker();
    }, 500);
});

btn6.addEventListener("click",()=>{
    performOperationOnClickBtn(btn6);
    setTimeout(() => {
        winChecker();
    }, 500);
});

btn7.addEventListener("click",()=>{
    performOperationOnClickBtn(btn7);
   setTimeout(() => {
        winChecker();
    }, 500);
});

btn8.addEventListener("click",()=>{
    performOperationOnClickBtn(btn8);
    setTimeout(() => {
        winChecker();
    }, 500);
});

btn9.addEventListener("click",()=>{
    performOperationOnClickBtn(btn9);
    setTimeout(() => {
        winChecker();
    }, 500);
});


winnerBoardCloseBtn.addEventListener("click", () => {
    winnerBoard.classList.add('d-none');
});


