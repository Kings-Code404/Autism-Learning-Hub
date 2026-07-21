"use strict";

/* ==========================================================
   TOOL MANAGER
   Paint Studio
========================================================== */

const ToolManager = {

    tools:{

        brush:"brush",

        eraser:"eraser",

        fill:"fill",

        line:"line",

        circle:"circle",

        square:"square",

        rectangle:"rectangle",

        triangle:"triangle",

        diamond:"diamond",

        oval:"oval",

        pentagon:"pentagon",

        hexagon:"hexagon",

        star:"star",

        heart:"heart",

        cloud:"cloud"

    },

    currentTool:"brush"

};

function initializeTools(){

    document
        .querySelectorAll(".tool")
        .forEach(button=>{

            button.addEventListener("click",()=>{

                selectTool(

                    button.dataset.tool

                );

            });

        });

}

function selectTool(tool){

    ToolManager.currentTool = tool;

    PaintStudio.currentTool = tool;

    document
        .querySelectorAll(".tool")
        .forEach(btn=>{

            btn.classList.remove("active");

        });

    document

        .querySelector(

            `[data-tool="${tool}"]`

        )

        ?.classList

        .add("active");

    updateCursor(tool);

    updateInstruction(tool);

}

function updateCursor(tool){

    switch(tool){

        case "brush":

            canvas.style.cursor="crosshair";

            break;

        case "eraser":

            canvas.style.cursor="cell";

            break;

        case "fill":

            canvas.style.cursor="pointer";

            break;

        default:

            canvas.style.cursor="crosshair";

    }

}

function updateInstruction(tool){

    const instruction =

        document.getElementById(

            "lessonInstruction"

        );

    const text={

        brush:

            "Draw freely with the brush.",

        eraser:

            "Erase the highlighted object.",

        fill:

            "Click a shape to fill it.",

        line:

            "Click and drag to draw a line.",

        circle:

            "Click to place a circle.",

        square:

            "Click to place a square.",

        rectangle:

            "Click to place a rectangle.",

        triangle:

            "Click to place a triangle.",

        star:

            "Click to place a star.",

        heart:

            "Click to place a heart.",

        pentagon:

            "Click to place a pentagon.",

        hexagon:

            "Click to place a hexagon.",

        oval:

            "Click to place an oval.",

        diamond:

            "Click to place a diamond.",

        cloud:

            "Click to place a cloud."

    };

    instruction.textContent =

        text[tool] ||

        "Paint something.";

}

function isShapeTool(){

    return [

        "circle",

        "square",

        "rectangle",

        "triangle",

        "diamond",

        "oval",

        "star",

        "heart",

        "pentagon",

        "hexagon",

        "cloud"

    ].includes(

        ToolManager.currentTool

    );

}

function drawSelectedShape(x,y){

    switch(

        ToolManager.currentTool

    ){

        case "circle":

            drawCircle(x,y);

            break;

        case "square":

            drawSquare(x,y);

            break;

        case "rectangle":

            drawRectangle(x,y);

            break;

        case "triangle":

            drawTriangle(x,y);

            break;

        case "diamond":

            drawDiamond(x,y);

            break;

        case "oval":

            drawOval(x,y);

            break;

        case "star":

            drawStar(x,y);

            break;

        case "heart":

            drawHeart(x,y);

            break;

        case "pentagon":

            drawPentagon(x,y);

            break;

        case "hexagon":

            drawHexagon(x,y);

            break;

        case "cloud":

            drawCloud(x,y);

            break;

    }

}

function enableTools(list){

    document

        .querySelectorAll(".tool")

        .forEach(button=>{

            button.disabled =

                !list.includes(

                    button.dataset.tool

                );

        });

}

function setBrushSize(size){

    PaintStudio.brushSize = size;

}

function setBrushColor(color){

    PaintStudio.selectedColor = color;

}