"use strict";

/* ==========================================================
   GUIDED DRAWING MANAGER
========================================================== */

const GuidedDrawing = {

    currentLesson: 0,

    currentStep: 0,

    lessons: []

};

GuidedDrawing.lessons = [

{

id:1,

title:"Draw a Smiley",

reward:5,

steps:[

{

instruction:"Draw a large circle.",

shape:"circle",

x:600,

y:300,

size:140

},

{

instruction:"Draw the left eye.",

shape:"circle",

x:555,

y:260,

size:12

},

{

instruction:"Draw the right eye.",

shape:"circle",

x:645,

y:260,

size:12

},

{

instruction:"Draw the smile.",

shape:"arc",

x:600,

y:320,

radius:60

}

]

},

{

id:2,

title:"Draw a House",

reward:8,

steps:[

{

instruction:"Draw the square house.",

shape:"square",

x:600,

y:340,

size:130

},

{

instruction:"Draw the triangle roof.",

shape:"triangle",

x:600,

y:180,

size:120

},

{

instruction:"Draw the door.",

shape:"rectangle",

x:600,

y:390,

width:70,

height:120

}

]

},

{

id:3,

title:"Draw a Tree",

reward:8,

steps:[

{

instruction:"Draw the trunk.",

shape:"rectangle",

x:600,

y:390,

width:60,

height:150

},

{

instruction:"Draw the leaves.",

shape:"cloud",

x:600,

y:210,

size:1

}

]

}

];

function startGuidedDrawing(index){

    GuidedDrawing.currentLesson=index;

    GuidedDrawing.currentStep=0;

    loadGuidedStep();

}

function loadGuidedStep(){

    const lesson=

    GuidedDrawing.lessons[

        GuidedDrawing.currentLesson

    ];

    const step=

    lesson.steps[

        GuidedDrawing.currentStep

    ];

    document.getElementById(

        "lessonTitle"

    ).textContent=

    lesson.title;

    document.getElementById(

        "lessonInstruction"

    ).textContent=

    step.instruction;

    drawGuide(step);

}

function drawGuide(step){

    ctx.save();

    ctx.globalAlpha=.25;

    ctx.strokeStyle="#94A3B8";

    ctx.lineWidth=5;

    switch(step.shape){

        case "circle":

            drawCircle(

                step.x,

                step.y,

                step.size,

                false

            );

            break;

        case "square":

            drawSquare(

                step.x,

                step.y,

                step.size,

                false

            );

            break;

        case "triangle":

            drawTriangle(

                step.x,

                step.y,

                step.size,

                false

            );

            break;

        case "rectangle":

            drawRectangle(

                step.x,

                step.y,

                step.width,

                step.height,

                false

            );

            break;

        case "cloud":

            drawCloud(

                step.x,

                step.y,

                step.size,

                false

            );

            break;

    }

    ctx.restore();

}

function completeCurrentStep(){

    GuidedDrawing.currentStep++;

    const lesson=

    GuidedDrawing.lessons[

        GuidedDrawing.currentLesson

    ];

    if(

        GuidedDrawing.currentStep

        >=

        lesson.steps.length

    ){

        finishGuidedLesson();

        return;

    }

    redrawScene();

    loadGuidedStep();

}

function finishGuidedLesson(){

    const lesson=

    GuidedDrawing.lessons[

        GuidedDrawing.currentLesson

    ];

    rewardStudent(

        lesson.reward,

        lesson.title+

        " completed!"

    );

}

const guidedMenu=[

"😊 Smiley",

"🏠 House",

"🌳 Tree",

"🌸 Flower",

"☀ Sun",

"☁ Cloud",

"🚗 Car",

"🐟 Fish",

"🦋 Butterfly",

"🍎 Apple",

"🍌 Banana",

"🍉 Watermelon",

"💻 Computer",

"🖥 Monitor",

"⌨ Keyboard",

"🖱 Mouse",

"📱 Mobile",

"🏫 School",

"📚 Book",

"✏ Pencil"

];