"use strict";

/* ============================================
   Paint Studio
   Main Controller
============================================ */

const PaintStudio = {

    currentLesson: 1,

    currentTool: "brush",

    selectedColor: "#EF4444",

    brushSize: 20,

    currentStudent: null,

    canvas: null,

    ctx: null,

    isDrawing: false,

    startX: 0,

    startY: 0

};

document.addEventListener("DOMContentLoaded", initPaintStudio);

function initPaintStudio(){

    loadStudent();

    initializeCanvas();

    initializeTools();

    initializeColors();

    initializeBrush();

    initializeButtons();

    loadLesson(1);

    updateStudentUI();

}

function loadStudent(){

    const student = JSON.parse(
        localStorage.getItem("currentStudent")
    );

    if(student){

        PaintStudio.currentStudent = student;

    }
    else{

        PaintStudio.currentStudent = {

            name:"Student",

            stars:0,

            level:1,

            progress:0

        };

    }

}

function updateStudentUI(){

    document.getElementById("studentStars").textContent =
        PaintStudio.currentStudent.stars;

    document.getElementById("studentLevel").textContent =
        PaintStudio.currentStudent.level;

}

function initializeCanvas(){

    PaintStudio.canvas =
        document.getElementById("paintCanvas");

    PaintStudio.ctx =
        PaintStudio.canvas.getContext("2d");

    PaintStudio.canvas.width = 1200;

    PaintStudio.canvas.height = 700;

}

function initializeTools(){

    document.querySelectorAll(".tool")

    .forEach(button=>{

        button.addEventListener("click",()=>{

            document
            .querySelectorAll(".tool")
            .forEach(btn=>{

                btn.classList.remove("active");

            });

            button.classList.add("active");

            PaintStudio.currentTool =
                button.dataset.tool;

        });

    });

}

function initializeColors(){

    document.querySelectorAll(".color")

    .forEach(color=>{

        color.addEventListener("click",()=>{

            document
            .querySelectorAll(".color")
            .forEach(c=>{

                c.classList.remove("selected");

            });

            color.classList.add("selected");

            PaintStudio.selectedColor =
                color.dataset.color;

        });

    });

}

function initializeBrush(){

    const slider =
        document.getElementById("brushSize");

    slider.addEventListener("input",()=>{

        PaintStudio.brushSize = slider.value;

        document.getElementById("brushValue")
            .textContent = slider.value;

    });

}

function initializeButtons(){

    document.getElementById("clearCanvas")

    .addEventListener("click",()=>{

        clearCanvas();

    });

    document.getElementById("saveDrawing")

    .addEventListener("click",()=>{

        saveDrawing();

    });

    document.getElementById("nextLesson")

    .addEventListener("click",()=>{

        nextLesson();

    });

    document.getElementById("previousLesson")

    .addEventListener("click",()=>{

        previousLesson();

    });

}

function loadLesson(number){

    PaintStudio.currentLesson = number;

    document.getElementById("lessonTitle")
        .textContent =
        "Lesson " + number;

    switch(number){

        case 1:

            lessonEraseShapes();

            break;

        case 2:

            lessonColorShapes();

            break;

        case 3:

            lessonDrawShapes();

            break;

        case 4:

            lessonGuidedDrawing();

            break;

        case 5:

            lessonFreeDrawing();

            break;

        case 6:

            lessonCreative();

            break;

        case 7:

            lessonAssessment();

            break;

    }

}