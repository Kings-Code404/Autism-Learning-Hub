"use strict";

/* ==========================================================
   AUTISM COMPUTER LEARNING SYSTEM
   Game Engine
========================================================== */

const GameEngine = {

    active:false,

    currentGame:null,

    score:0,

    stars:0,

    level:1,

    timer:null,

    remainingTime:60,

    totalQuestions:0,

    correctAnswers:0,

    wrongAnswers:0,

    gameStarted:false

};

GameEngine.games=[

    {
        id:1,
        name:"Balloon Letter Pop"
    },

    {
        id:2,
        name:"Keyboard Treasure Hunt"
    },

    {
        id:3,
        name:"Memory Match"
    },

    {
        id:4,
        name:"Typing Race"
    },

    {
        id:5,
        name:"Whack A Key"
    }

];

GameEngine.start=function(){

    this.active=true;

    this.gameStarted=true;

    this.score=0;

    this.correctAnswers=0;

    this.wrongAnswers=0;

    this.remainingTime=60;

    this.showGameMenu();

};

GameEngine.showGameMenu=function(){

    const area=

    document.getElementById(

        "activityArea"

    );

    let html=`

    <div class="game-menu">

    <h2>Choose a Game</h2>

    `;

    this.games.forEach(game=>{

        html+=`

        <button

        class="game-btn"

        onclick="GameEngine.loadGame(${game.id})">

        ${game.name}

        </button>

        `;

    });

    html+=`</div>`;

    area.innerHTML=html;

};

GameEngine.loadGame=function(id){

    this.currentGame=id;

    switch(id){

        case 1:

            this.balloonGame();

            break;

        case 2:

            this.treasureGame();

            break;

        case 3:

            this.memoryGame();

            break;

        case 4:

            this.typingRace();

            break;

        case 5:

            this.whackKey();

            break;

    }

};

GameEngine.startTimer=function(){

    clearInterval(this.timer);

    this.timer=setInterval(()=>{

        this.remainingTime--;

        this.updateHUD();

        if(this.remainingTime<=0){

            this.finishGame();

        }

    },1000);

};

GameEngine.updateHUD=function(){

    const timer=

    document.getElementById(

        "gameTimer"

    );

    if(timer){

        timer.innerHTML=

        this.remainingTime;

    }

};

GameEngine.balloonGame=function(){

    const area=

    document.getElementById(

        "activityArea"

    );

    area.innerHTML=`

    <div class="game-header">

        <div>

        Time:

        <span id="gameTimer">

        60

        </span>

        </div>

        <div>

        Score:

        <span id="gameScore">

        0

        </span>

        </div>

    </div>

    <div

    id="balloonArea"

    class="balloon-area">

    </div>

    `;

    this.startTimer();

    this.spawnBalloon();

};

GameEngine.spawnBalloon=function(){

    const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const random=

        letters[

            Math.floor(

                Math.random()*

                letters.length

            )

        ];

    const balloon=

    document.createElement("div");

    balloon.className="balloon";

    balloon.innerHTML=random;

    balloon.style.left=

        Math.random()*85+"%";

    balloon.onclick=()=>{

        this.popBalloon(

            balloon,

            random

        );

    };

    document.getElementById(

        "balloonArea"

    ).appendChild(balloon);

    balloon.animate(

    [

        {

            transform:

            "translateY(0)"

        },

        {

            transform:

            "translateY(-500px)"

        }

    ],

    {

        duration:5000,

        easing:"linear"

    });

    setTimeout(()=>{

        balloon.remove();

        if(this.active){

            this.spawnBalloon();

        }

    },5000);

};

GameEngine.popBalloon=function(balloon,letter){

    balloon.remove();

    this.score+=10;

    this.correctAnswers++;

    rewardStudent(

        2,

        "Balloon Pop"

    );

    playSound("correct");

    document.getElementById(

        "gameScore"

    ).innerHTML=

    this.score;

    this.spawnBalloon();

};

GameEngine.finishGame=function(){

    clearInterval(this.timer);

    this.active=false;

    LessonManager.complete();

    showToast(

        "Game Finished"

    );

};

GameEngine.report=function(){

    return{

        score:

            this.score,

        correct:

            this.correctAnswers,

        wrong:

            this.wrongAnswers,

        stars:

            this.stars

    };

};