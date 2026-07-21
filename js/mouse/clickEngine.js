"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Click Engine
========================================================== */

const ClickEngine = {

    mode: "single",

    active: false,

    target: null,

    score: 0,

    totalTargets: 10,

    completedTargets: 0,

    missedClicks: 0,

    reactionTimes: [],

    startTime: 0,

    clickStartTime: 0,

    moveInterval: null

};

ClickEngine.start = function(){

    this.mode = "single";

    initializeClickLesson();

};

ClickEngine.startDoubleClick = function(){

    this.mode = "double";

    initializeClickLesson();

};

ClickEngine.startRightClick = function(){

    this.mode = "right";

    initializeClickLesson();

};

function initializeClickLesson(){

    ClickEngine.active = true;

    ClickEngine.score = 0;

    ClickEngine.completedTargets = 0;

    ClickEngine.missedClicks = 0;

    ClickEngine.reactionTimes = [];

    ClickEngine.startTime = Date.now();

    spawnClickTarget();

}

function spawnClickTarget(){

    const canvas = document.getElementById("gameCanvas");

    let target = document.getElementById("targetObject");

    if(!target){

        target = document.createElement("div");

        target.id = "targetObject";

        target.className = "target";

        canvas.appendChild(target);

    }

    target.innerHTML = randomObject();

    target.style.left = random(20, canvas.clientWidth - 120) + "px";

    target.style.top = random(20, canvas.clientHeight - 120) + "px";

    ClickEngine.target = target;

    ClickEngine.clickStartTime = Date.now();

    registerClickEvents();

}

function registerClickEvents(){

    const target = ClickEngine.target;

    target.onclick = null;

    target.ondblclick = null;

    target.oncontextmenu = null;

    switch(ClickEngine.mode){

        case "single":

            target.onclick = handleCorrectClick;

            break;

        case "double":

            target.ondblclick = handleCorrectClick;

            break;

        case "right":

            target.oncontextmenu = handleRightClick;

            break;

    }

}

function handleCorrectClick(e){

    e.preventDefault();

    recordReactionTime();

    ClickEngine.score++;

    ClickEngine.completedTargets++;

    rewardStudent(1, "Correct!");

    updateLessonProgress(10);

    playSound("correct");

    if(

        ClickEngine.completedTargets >=

        ClickEngine.totalTargets

    ){

        finishClickLesson();

        return;

    }

    spawnClickTarget();

}

function handleRightClick(e){

    e.preventDefault();

    handleCorrectClick(e);

}

function recordReactionTime(){

    const reaction =

        Date.now() -

        ClickEngine.clickStartTime;

    ClickEngine.reactionTimes.push(reaction);

}

document.getElementById("gameCanvas")

.addEventListener("click", function(e){

    if(

        !ClickEngine.active

    ){

        return;

    }

    if(

        e.target.id !== "targetObject"

    ){

        ClickEngine.missedClicks++;

    }

});

function finishClickLesson(){

    ClickEngine.active = false;

    updateLessonProgress(100);

    rewardStudent(

        10,

        "Lesson Completed"

    );

    showToast(

        randomPraise()

    );

}

ClickEngine.startMovingTargets = function(){

    this.mode = "moving";

    initializeClickLesson();

    this.moveInterval = setInterval(

        moveTarget,

        1200

    );

};

function moveTarget(){

    if(

        !ClickEngine.active ||

        !ClickEngine.target

    ){

        return;

    }

    const canvas =

        document.getElementById(

            "gameCanvas"

        );

    ClickEngine.target.style.left =

        random(

            20,

            canvas.clientWidth - 120

        ) + "px";

    ClickEngine.target.style.top =

        random(

            20,

            canvas.clientHeight - 120

        ) + "px";

}

ClickEngine.startDesktopSimulation = function(){

    ClickEngine.mode = "desktop";

    const canvas =

        document.getElementById(

            "gameCanvas"

        );

    canvas.innerHTML = `

        <div class="desktop">

            <div class="desktop-icon" id="folder">

                📁

                <p>Folder</p>

            </div>

            <div class="desktop-icon" id="paint">

                🎨

                <p>Paint</p>

            </div>

            <div class="desktop-icon" id="computer">

                💻

                <p>Computer</p>

            </div>

        </div>

    `;

    document

    .querySelectorAll(".desktop-icon")

    .forEach(icon=>{

        icon.onclick = ()=>{

            rewardStudent(

                2,

                "Correct"

            );

            updateLessonProgress(34);

        };

    });

};

function getAverageReactionTime(){

    if(

        ClickEngine.reactionTimes.length === 0

    ){

        return 0;

    }

    const total =

        ClickEngine.reactionTimes.reduce(

            (a,b)=>a+b,

            0

        );

    return Math.round(

        total /

        ClickEngine.reactionTimes.length

    );

}

function getClickAccuracy(){

    const total =

        ClickEngine.completedTargets +

        ClickEngine.missedClicks;

    if(total===0){

        return 100;

    }

    return Math.round(

        (

            ClickEngine.completedTargets /

            total

        ) * 100

    );

}

function getClickReport(){

    return{

        score: ClickEngine.score,

        accuracy: getClickAccuracy(),

        averageReaction:

            getAverageReactionTime(),

        missed:

            ClickEngine.missedClicks,

        completed:

            ClickEngine.completedTargets

    };

}

ClickEngine.stop = function(){

    this.active = false;

    clearInterval(this.moveInterval);

};