"use strict";

/* ==========================================
   LESSON MANAGER
   Paint Studio
========================================== */

const lessons = [

    {

        id:1,

        name:"Erase Shapes",

        instruction:"Erase the highlighted shape.",

        type:"erase"

    },

    {

        id:2,

        name:"Color Shapes",

        instruction:"Color the shape using the correct color.",

        type:"color"

    },

    {

        id:3,

        name:"Draw Shapes",

        instruction:"Draw the requested shape.",

        type:"draw"

    },

    {

        id:4,

        name:"Guided Drawing",

        instruction:"Trace over the guide lines.",

        type:"guided"

    },

    {

        id:5,

        name:"Free Drawing",

        instruction:"Draw anything you like!",

        type:"free"

    },

    {

        id:6,

        name:"Creative Challenge",

        instruction:"Complete today's challenge.",

        type:"creative"

    },

    {

        id:7,

        name:"Final Assessment",

        instruction:"Complete every activity.",

        type:"assessment"

    }

];

function loadLesson(id){

    const lesson =
        lessons.find(l=>l.id===id);

    if(!lesson) return;

    PaintStudio.currentLesson=id;

    document.getElementById("lessonTitle")
        .textContent=lesson.name;

    document.getElementById("lessonInstruction")
        .textContent=lesson.instruction;

    updateProgress();

    clearCanvas();

    switch(lesson.type){

        case "erase":

            startEraseLesson();

            break;

        case "color":

            startColorLesson();

            break;

        case "draw":

            startDrawLesson();

            break;

        case "guided":

            startGuidedLesson();

            break;

        case "free":

            startFreeLesson();

            break;

        case "creative":

            startCreativeLesson();

            break;

        case "assessment":

            startAssessmentLesson();

            break;

    }

}

function previousLesson(){

    if(PaintStudio.currentLesson>1){

        loadLesson(

            PaintStudio.currentLesson-1

        );

    }

}

function nextLesson(){

    if(

        PaintStudio.currentLesson

        <

        lessons.length

    ){

        loadLesson(

            PaintStudio.currentLesson+1

        );

    }

}

function updateProgress(){

    const percent=

        (

            PaintStudio.currentLesson

            /

            lessons.length

        )

        *100;

    document.getElementById(

        "lessonProgress"

    ).style.width=

    percent+"%";

}

function startEraseLesson(){

    currentTask={

        action:"erase",

        shape:"circle",

        color:"#3B82F6"

    };

    buildTaskList([

        "Erase Circle",

        "Erase Square",

        "Erase Triangle",

        "Erase Star",

        "Erase Heart"

    ]);

    drawEraseScene();

}

function startColorLesson(){

    currentTask={

        action:"color",

        shape:"circle",

        color:"#EF4444"

    };

    buildTaskList([

        "Color Circle",

        "Color Square",

        "Color Triangle",

        "Color Star",

        "Color Heart"

    ]);

    drawColorScene();

}

const drawingShapes=[

"circle",

"square",

"triangle",

"star",

"heart",

"pentagon",

"hexagon",

"oval",

"diamond",

"cloud"

];

function startDrawLesson(){

    currentShapeIndex=0;

    askNextShape();

}

function askNextShape(){

    if(

        currentShapeIndex

        >=

        drawingShapes.length

    ){

        finishLesson();

        return;

    }

    const shape=

    drawingShapes[

        currentShapeIndex

    ];

    document.getElementById(

        "lessonInstruction"

    ).textContent=

    "Draw a "+shape;

}

const guidedDrawings=[

"house",

"tree",

"flower",

"car",

"computer",

"mouse",

"keyboard",

"school"

];

function startGuidedLesson(){

    currentGuide=0;

    loadGuide();

}

function startFreeLesson(){

    document.getElementById(

        "lessonInstruction"

    ).textContent=

    "Draw anything you like.";

}

const challenges=[

"Draw your family",

"Draw your school",

"Draw a computer",

"Draw your classroom",

"Draw your favorite fruit",

"Draw your home",

"Draw a smiling face",

"Draw a rainbow"

];

function startCreativeLesson(){

    const random=

    Math.floor(

        Math.random()

        *

        challenges.length

    );

    document.getElementById(

        "lessonInstruction"

    ).textContent=

    challenges[random];

}

function startAssessmentLesson(){

    document.getElementById(

        "lessonInstruction"

    ).textContent=

    "Complete every drawing activity.";

}

function finishLesson(){

    rewardStudent(

        5,

        "Lesson Complete!"

    );

}