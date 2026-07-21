"use strict";

/* ==========================================================
   SHAPE MANAGER
   Paint Studio
========================================================== */

const DEFAULT_SIZE = 80;

/* ==========================================================
   COMMON STYLE
========================================================== */

function applyShapeStyle(fill = false){

    ctx.lineWidth = PaintStudio.brushSize;

    ctx.strokeStyle = PaintStudio.selectedColor;

    ctx.fillStyle = PaintStudio.selectedColor;

    ctx.lineJoin = "round";

    ctx.lineCap = "round";

    if(fill){

        ctx.fill();

    }else{

        ctx.stroke();

    }

}

/* ==========================================================
   CIRCLE
========================================================== */

function drawCircle(x,y,size=DEFAULT_SIZE,fill=false){

    ctx.beginPath();

    ctx.arc(x,y,size,0,Math.PI*2);

    applyShapeStyle(fill);

}

/* ==========================================================
   SQUARE
========================================================== */

function drawSquare(x,y,size=DEFAULT_SIZE,fill=false){

    ctx.beginPath();

    ctx.rect(

        x-size,

        y-size,

        size*2,

        size*2

    );

    applyShapeStyle(fill);

}

/* ==========================================================
   RECTANGLE
========================================================== */

function drawRectangle(x,y,width=180,height=120,fill=false){

    ctx.beginPath();

    ctx.rect(

        x-width/2,

        y-height/2,

        width,

        height

    );

    applyShapeStyle(fill);

}

/* ==========================================================
   TRIANGLE
========================================================== */

function drawTriangle(x,y,size=DEFAULT_SIZE,fill=false){

    ctx.beginPath();

    ctx.moveTo(x,y-size);

    ctx.lineTo(x-size,y+size);

    ctx.lineTo(x+size,y+size);

    ctx.closePath();

    applyShapeStyle(fill);

}

/* ==========================================================
   DIAMOND
========================================================== */

function drawDiamond(x,y,size=DEFAULT_SIZE,fill=false){

    ctx.beginPath();

    ctx.moveTo(x,y-size);

    ctx.lineTo(x+size,y);

    ctx.lineTo(x,y+size);

    ctx.lineTo(x-size,y);

    ctx.closePath();

    applyShapeStyle(fill);

}

/* ==========================================================
   OVAL
========================================================== */

function drawOval(x,y,size=DEFAULT_SIZE,fill=false){

    ctx.beginPath();

    ctx.ellipse(

        x,

        y,

        size,

        size*0.65,

        0,

        0,

        Math.PI*2

    );

    applyShapeStyle(fill);

}

/* ==========================================================
   POLYGON
========================================================== */

function drawPolygon(

    x,

    y,

    radius,

    sides,

    fill=false

){

    ctx.beginPath();

    for(let i=0;i<sides;i++){

        const angle=

            (Math.PI*2/sides)*i-

            Math.PI/2;

        const px=

            x+

            radius*Math.cos(angle);

        const py=

            y+

            radius*Math.sin(angle);

        if(i===0){

            ctx.moveTo(px,py);

        }else{

            ctx.lineTo(px,py);

        }

    }

    ctx.closePath();

    applyShapeStyle(fill);

}

/* ==========================================================
   PENTAGON
========================================================== */

function drawPentagon(x,y,size=DEFAULT_SIZE,fill=false){

    drawPolygon(

        x,

        y,

        size,

        5,

        fill

    );

}

/* ==========================================================
   HEXAGON
========================================================== */

function drawHexagon(x,y,size=DEFAULT_SIZE,fill=false){

    drawPolygon(

        x,

        y,

        size,

        6,

        fill

    );

}

/* ==========================================================
   STAR
========================================================== */

function drawStar(

    x,

    y,

    outer=80,

    inner=35,

    fill=false

){

    let rotation=

        Math.PI/2*3;

    let step=

        Math.PI/5;

    ctx.beginPath();

    ctx.moveTo(x,y-outer);

    for(let i=0;i<5;i++){

        ctx.lineTo(

            x+

            Math.cos(rotation)*outer,

            y+

            Math.sin(rotation)*outer

        );

        rotation+=step;

        ctx.lineTo(

            x+

            Math.cos(rotation)*inner,

            y+

            Math.sin(rotation)*inner

        );

        rotation+=step;

    }

    ctx.closePath();

    applyShapeStyle(fill);

}

/* ==========================================================
   HEART
========================================================== */

function drawHeart(x,y,size=1,fill=false){

    ctx.beginPath();

    ctx.moveTo(x,y);

    ctx.bezierCurveTo(

        x-80*size,

        y-90*size,

        x-180*size,

        y+40*size,

        x,

        y+180*size

    );

    ctx.bezierCurveTo(

        x+180*size,

        y+40*size,

        x+80*size,

        y-90*size,

        x,

        y

    );

    applyShapeStyle(fill);

}

/* ==========================================================
   CLOUD
========================================================== */

function drawCloud(x,y,size=1,fill=false){

    ctx.beginPath();

    ctx.arc(x-70*size,y,40*size,0,Math.PI*2);

    ctx.arc(x,y-30*size,55*size,0,Math.PI*2);

    ctx.arc(x+70*size,y,45*size,0,Math.PI*2);

    ctx.arc(x,y+10*size,70*size,0,Math.PI);

    ctx.closePath();

    applyShapeStyle(fill);

}

/* ==========================================================
   LINE
========================================================== */

function drawLine(x1,y1,x2,y2){

    ctx.beginPath();

    ctx.moveTo(x1,y1);

    ctx.lineTo(x2,y2);

    ctx.strokeStyle=

        PaintStudio.selectedColor;

    ctx.lineWidth=

        PaintStudio.brushSize;

    ctx.stroke();

}