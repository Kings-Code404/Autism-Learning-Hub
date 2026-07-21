"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Cursor Engine
========================================================== */

const CursorEngine = {

    target:null,

    active:false,

    startTime:0,

    endTime:0,

    mistakes:0,

    distance:0,

    lastX:0,

    lastY:0,

    targetReached:false

};

CursorEngine.start = function(){

    this.active = true;

    this.targetReached = false;

    this.startTime = Date.now();

    this.mistakes = 0;

    createRandomTarget();

    document.addEventListener(

        "mousemove",

        trackCursor

    );

};

function createRandomTarget(){

    const area =

        document.getElementById(

            "gameCanvas"

        );

    const target =

        document.getElementById(

            "targetObject"

        );

    const maxX =

        area.clientWidth - 120;

    const maxY =

        area.clientHeight - 120;

    target.style.left =

        random(20,maxX) + "px";

    target.style.top =

        random(20,maxY) + "px";

    CursorEngine.target = target;

}

function trackCursor(event){

    if(!CursorEngine.active){

        return;

    }

    calculateDistance(

        event.clientX,

        event.clientY

    );

}

function calculateDistance(x,y){

    if(

        CursorEngine.lastX === 0

    ){

        CursorEngine.lastX = x;

        CursorEngine.lastY = y;

        return;

    }

    const dx =

        x - CursorEngine.lastX;

    const dy =

        y - CursorEngine.lastY;

    CursorEngine.distance +=

        Math.sqrt(

            dx * dx +

            dy * dy

        );

    CursorEngine.lastX = x;

    CursorEngine.lastY = y;

}

document

.getElementById(

    "targetObject"

)

.addEventListener(

"mouseenter",

function(){

    if(

        !CursorEngine.active ||

        CursorEngine.targetReached

    ){

        return;

    }

    CursorEngine.targetReached = true;

    CursorEngine.endTime = Date.now();

    completeCursorLesson();

});

function completeCursorLesson(){

    CursorEngine.active = false;

    document.removeEventListener(

        "mousemove",

        trackCursor

    );

    updateLessonProgress(100);

    rewardStudent(

        5,

        "Target Reached!"

    );

    showToast(

        randomPraise()

    );

}

CursorEngine.startPath = function(){

    this.active = true;

    this.mistakes = 0;

    this.startTime = Date.now();

    drawPath();

};

function drawPath(){

    const area =

        document.getElementById(

            "gameCanvas"

        );

    area.innerHTML +=

    `

    <svg id="pathSvg"

         width="100%"

         height="100%">

        <path

        d="M50 300

           C200 100

           450 500

           700 250

           1000 350"

        stroke="#3B82F6"

        stroke-width="40"

        fill="none"

        stroke-linecap="round"/>

    </svg>

    `;

}

CursorEngine.startMaze = function(){

    this.active = true;

    this.startTime = Date.now();

    buildMaze();

};

function buildMaze(){

    const area =

        document.getElementById(

            "gameCanvas"

        );

    area.innerHTML =

    `

    <div class="maze">

        <div class="start">

            START

        </div>

        <div class="finish">

            FINISH

        </div>

    </div>

    `;

}

function getCursorAccuracy(){

    if(

        CursorEngine.mistakes === 0

    ){

        return 100;

    }

    return Math.max(

        0,

        100 -

        CursorEngine.mistakes * 5

    );

}

function getCursorTime(){

    return Math.floor(

        (

            CursorEngine.endTime -

            CursorEngine.startTime

        ) / 1000

    );

}

function getCursorReport(){

    return{

        time:getCursorTime(),

        accuracy:getCursorAccuracy(),

        mistakes:CursorEngine.mistakes,

        distance:

        Math.round(

            CursorEngine.distance

        ),

        completed:

        CursorEngine.targetReached

    };

}

CursorEngine.stop = function(){

    this.active = false;

    document.removeEventListener(

        "mousemove",

        trackCursor

    );

};