console.log("heyy");
let gameSeq = [];
let userSeq = [];
let btns = ["azure", "pink", "blue", "green"];

let started = false;
let level = 0;
let highScore = 0;       //MADE CHANGES

document.addEventListener("keypress", function() {
    if(started == false) {
        console.log("Game is started");
        started = true;
        levelUp();
    }
});
function btnFlash(btn) {                  //2
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash")
    },300);   
}

function levelUp() {
    userSeq = [];                                 // 1
    level++;
    let h4 = document.querySelector("h4");
    h4.innerHTML = `Level ${level}`;

    let randInd = Math.floor(Math.random()*3);
    let randCol = btns[randInd];
    let randBtn = document.querySelector(`.${randCol}`);
    gameSeq.push(randCol);
    console.log(gameSeq);
    btnFlash(randBtn);
    highScore = Math.max(highScore, level-1);      //Made CHANGES
    let h3 = document.querySelector("h3");         //MADE CHANGES
    h3.innerHTML = `High Score: ${highScore}`;             //MADE CHANGES
}
function checkAns(ind) {                    //5th
    if(gameSeq[ind]==userSeq[ind]) {
        if(gameSeq.length==userSeq.length) {
            setTimeout(levelUp, 1000);
        }

    } else {
        let h4 = document.querySelector("h4");
        h4.innerHTML=`GAME OVER. Your score was ${level-1} <br>Press any key to start`
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 175)
        reset();
    }
}
function btnPress() {             //4
    let btn = this;
    btnFlash(btn);
    let pressedCol = btn.getAttribute("id");
    userSeq.push(pressedCol);
    checkAns(userSeq.length-1);
}
let allbtns = document.querySelectorAll(".box");    //3
for(btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {                  //6th
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}