"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Drag & Drop Engine
========================================================== */

const DragDropEngine = {

    active:false,

    score:0,

    completed:0,

    totalTasks:5,

    currentTask:null,

    startTime:0,

    endTime:0,

    mistakes:0,

    draggedItem:null

};

DragDropEngine.start = function(){

    this.active = true;

    this.score = 0;

    this.completed = 0;

    this.mistakes = 0;

    this.startTime = Date.now();

    loadDragTask();

};

const dragTasks=[

{

item:"🍎",

label:"Apple",

target:"basket"

},

{

item:"📁",

label:"Folder",

target:"computer"

},

{

item:"🖱",

label:"Mouse",

target:"computer"

},

{

item:"⌨️",

label:"Keyboard",

target:"computer"

},

{

item:"🎨",

label:"Paint",

target:"folder"

}

];

function loadDragTask(){

    if(

        DragDropEngine.completed >=

        DragDropEngine.totalTasks

    ){

        finishDragLesson();

        return;

    }

    DragDropEngine.currentTask =

        dragTasks[

            DragDropEngine.completed

        ];

    buildDragInterface();

}

function buildDragInterface(){

    const area =

        document.getElementById("gameCanvas");

    const task =

        DragDropEngine.currentTask;

    area.innerHTML = `

    <div class="drag-area">

        <h2>

            Drag the

            ${task.label}

        </h2>

        <div

            id="dragItem"

            class="drag-item"

            draggable="true">

            ${task.item}

        </div>

        <div class="drop-zone"

             id="${task.target}">

            Drop Here

        </div>

    </div>

    `;

    initializeDragEvents();

}

function initializeDragEvents(){

    const item =

        document.getElementById(

            "dragItem"

        );

    const zone =

        document.querySelector(

            ".drop-zone"

        );

    item.addEventListener(

        "dragstart",

        dragStart

    );

    zone.addEventListener(

        "dragover",

        dragOver

    );

    zone.addEventListener(

        "drop",

        dropItem

    );

}

function dragStart(event){

    DragDropEngine.draggedItem =

        event.target;

}

function dragOver(event){

    event.preventDefault();

}

function dropItem(event){

    event.preventDefault();

    event.target.appendChild(

        DragDropEngine.draggedItem

    );

    rewardStudent(

        2,

        "Correct"

    );

    playSound("correct");

    updateLessonProgress(20);

    DragDropEngine.score++;

    DragDropEngine.completed++;

    showToast(

        "Great Job!"

    );

    setTimeout(

        loadDragTask,

        800

    );

}

function wrongDrop(){

    DragDropEngine.mistakes++;

    playSound("wrong");

    showToast(

        "Try Again",

        "warning"

    );

}

function finishDragLesson(){

    DragDropEngine.active = false;

    DragDropEngine.endTime = Date.now();

    rewardStudent(

        10,

        "Drag & Drop Completed"

    );

    showToast(

        "🎉 Excellent!"

    );

    updateLessonProgress(100);

}

function getDragTime(){

    return Math.floor(

        (

            DragDropEngine.endTime -

            DragDropEngine.startTime

        )/1000

    );

}

function getDragAccuracy(){

    const total =

        DragDropEngine.score +

        DragDropEngine.mistakes;

    if(total===0){

        return 100;

    }

    return Math.round(

        (

            DragDropEngine.score /

            total

        )*100

    );

}

function getDragReport(){

    return{

        completed:

        DragDropEngine.completed,

        score:

        DragDropEngine.score,

        mistakes:

        DragDropEngine.mistakes,

        accuracy:

        getDragAccuracy(),

        time:

        getDragTime()

    };

}

DragDropEngine.stop = function(){

    this.active = false;

};