"use strict";

/* ==========================================================
   CANVAS MANAGER
   Paint Studio
========================================================== */

let canvas;
let ctx;

let isDrawing = false;

let startX = 0;
let startY = 0;

function initializeCanvas(){

    canvas = document.getElementById("paintCanvas");

    ctx = canvas.getContext("2d");

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    registerCanvasEvents();

}

function resizeCanvas(){

    const wrapper =
        document.querySelector(".canvas-wrapper");

    canvas.width =
        wrapper.clientWidth - 40;

    canvas.height = 650;

    redrawScene();

}

function registerCanvasEvents(){

    canvas.addEventListener(
        "mousedown",
        startDrawing
    );

    canvas.addEventListener(
        "mousemove",
        draw
    );

    canvas.addEventListener(
        "mouseup",
        stopDrawing
    );

    canvas.addEventListener(
        "mouseleave",
        stopDrawing
    );

}

function startDrawing(e){

    isDrawing = true;

    const pos = getMousePosition(e);

    startX = pos.x;

    startY = pos.y;

    if(PaintStudio.currentTool==="brush"){

        ctx.beginPath();

        ctx.moveTo(startX,startY);

    }

}

function stopDrawing(){

    if(!isDrawing) return;

    isDrawing = false;

    switch(PaintStudio.currentTool){

        case "circle":

            drawCircle(startX,startY);

            break;

        case "square":

            drawSquare(startX,startY);

            break;

        case "triangle":

            drawTriangle(startX,startY);

            break;

        case "star":

            drawStar(startX,startY);

            break;

        case "heart":

            drawHeart(startX,startY);

            break;

        case "pentagon":

            drawPentagon(startX,startY);

            break;

        case "hexagon":

            drawHexagon(startX,startY);

            break;

        case "oval":

            drawOval(startX,startY);

            break;

        case "diamond":

            drawDiamond(startX,startY);

            break;

        case "cloud":

            drawCloud(startX,startY);

            break;

    }

}

function draw(e){

    if(!isDrawing) return;

    const pos = getMousePosition(e);

    switch(PaintStudio.currentTool){

        case "brush":

            drawBrush(pos);

            break;

        case "eraser":

            eraseBrush(pos);

            break;

    }

}

function getMousePosition(e){

    const rect =
        canvas.getBoundingClientRect();

    return{

        x:e.clientX-rect.left,

        y:e.clientY-rect.top

    };

}

function drawBrush(pos){

    ctx.globalCompositeOperation =
        "source-over";

    ctx.strokeStyle =
        PaintStudio.selectedColor;

    ctx.lineWidth =
        PaintStudio.brushSize;

    ctx.lineCap = "round";

    ctx.lineTo(pos.x,pos.y);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(pos.x,pos.y);

}

function eraseBrush(pos){

    ctx.globalCompositeOperation =
        "destination-out";

    ctx.lineWidth =
        PaintStudio.brushSize+10;

    ctx.lineCap="round";

    ctx.lineTo(pos.x,pos.y);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(pos.x,pos.y);

}

function clearCanvas(){

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    redrawScene();

}

function redrawScene(){

    switch(PaintStudio.currentLesson){

        case 1:

            drawEraseScene();

            break;

        case 2:

            drawColorScene();

            break;

        case 3:

            break;

        case 4:

            drawGuideScene();

            break;

    }

}

function saveDrawing(){

    const image =

        canvas.toDataURL("image/png");

    let gallery =

        JSON.parse(

            localStorage.getItem(

                "paintGallery"

            )

        ) || [];

    gallery.push({

        student:

        PaintStudio.currentStudent.name,

        image,

        date:

        new Date()

        .toLocaleString()

    });

    localStorage.setItem(

        "paintGallery",

        JSON.stringify(gallery)

    );

    rewardStudent(

        1,

        "Drawing Saved!"

    );

}

function downloadDrawing(){

    const link =

        document.createElement("a");

    link.download="drawing.png";

    link.href=

        canvas.toDataURL();

    link.click();

}