/* ==========================================================
   CONFETTI ENGINE
   Autism Learning Hub
========================================================== */

const Confetti={

    canvas:null,

    ctx:null,

    particles:[],

    animation:null,

    colors:[

        "#EF4444",

        "#F59E0B",

        "#FACC15",

        "#22C55E",

        "#06B6D4",

        "#3B82F6",

        "#8B5CF6",

        "#EC4899"

    ],

    running:false

};

/* ==========================================================
   INITIALIZE
========================================================== */

Confetti.init=function(){

    this.canvas=document.createElement(

        "canvas"

    );

    this.canvas.id="confettiCanvas";

    document.body.appendChild(

        this.canvas

    );

    this.ctx=this.canvas.getContext("2d");

    this.resize();

    window.addEventListener(

        "resize",

        ()=>this.resize()

    );

};

/* ==========================================================
   RESIZE
========================================================== */

Confetti.resize=function(){

    this.canvas.width=

    window.innerWidth;

    this.canvas.height=

    window.innerHeight;

};

/* ==========================================================
   CREATE PARTICLES
========================================================== */

Confetti.createParticles=function(

    count=200

){

    this.particles=[];

    for(

        let i=0;

        i<count;

        i++

    ){

        this.particles.push({

            x:Math.random()

            *this.canvas.width,

            y:-20-

            Math.random()*800,

            size:

            Math.random()*10+5,

            color:

            this.colors[

                Math.floor(

                    Math.random()

                    *

                    this.colors.length

                )

            ],

            speedY:

            Math.random()*4+3,

            speedX:

            Math.random()*4-2,

            rotation:

            Math.random()*360,

            rotateSpeed:

            Math.random()*8-4

        });

    }

};

/* ==========================================================
   START
========================================================== */

Confetti.start=function(){

    if(this.running){

        return;

    }

    this.running=true;

    this.createParticles();

    this.animate();

};

/* ==========================================================
   STOP
========================================================== */

Confetti.stop=function(){

    this.running=false;

    cancelAnimationFrame(

        this.animation

    );

    this.ctx.clearRect(

        0,

        0,

        this.canvas.width,

        this.canvas.height

    );

};

/* ==========================================================
   DRAW PARTICLES
========================================================== */

Confetti.draw=function(){

    this.ctx.clearRect(

        0,

        0,

        this.canvas.width,

        this.canvas.height

    );

    this.particles.forEach(p=>{

        this.ctx.save();

        this.ctx.translate(

            p.x,

            p.y

        );

        this.ctx.rotate(

            p.rotation*Math.PI/180

        );

        this.ctx.fillStyle=p.color;

        this.ctx.fillRect(

            -p.size/2,

            -p.size/2,

            p.size,

            p.size

        );

        this.ctx.restore();

    });

};

/* ==========================================================
   UPDATE PARTICLES
========================================================== */

Confetti.update=function(){

    this.particles.forEach(p=>{

        p.x+=p.speedX;

        p.y+=p.speedY;

        p.rotation+=p.rotateSpeed;

        if(

            p.y>

            this.canvas.height+20

        ){

            p.y=-20;

            p.x=Math.random()

            *this.canvas.width;

        }

    });

};

/* ==========================================================
   ANIMATION LOOP
========================================================== */

Confetti.animate=function(){

    if(!this.running){

        return;

    }

    this.update();

    this.draw();

    this.animation=

    requestAnimationFrame(

        ()=>this.animate()

    );

};

/* ==========================================================
   FIREWORKS
========================================================== */

Confetti.fireworks=function(){

    this.createParticles(

        350

    );

    this.start();

};

/* ==========================================================
   FLYING STARS
========================================================== */

Confetti.stars=function(){

    this.colors=[

        "#FFD700",

        "#FACC15",

        "#FFF176"

    ];

    this.createParticles(

        180

    );

    this.start();

};

/* ==========================================================
   TROPHY CELEBRATION
========================================================== */

Confetti.trophy=function(){

    this.colors=[

        "#FFD700",

        "#F59E0B",

        "#FCD34D",

        "#FFFFFF"

    ];

    this.createParticles(

        450

    );

    this.start();

};

/* ==========================================================
   AUTO STOP
========================================================== */

Confetti.autoStop=function(

    duration=4000

){

    setTimeout(()=>{

        this.stop();

    },duration);

};

/* ==========================================================
   QUICK CELEBRATION
========================================================== */

Confetti.celebrate=function(){

    this.createParticles(

        250

    );

    this.start();

    this.autoStop();

};

/* ==========================================================
   DESTROY
========================================================== */

Confetti.destroy=function(){

    this.stop();

    if(this.canvas){

        this.canvas.remove();

    }

    this.canvas=null;

    this.ctx=null;

    this.particles=[];

};


/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Confetti.init();

    }

);