const target=document.getElementById("target");

const scoreText=document.getElementById("score");

const starText=document.getElementById("stars");

const timerText=document.getElementById("timer");

const levelText=document.getElementById("level");

const instruction=document.getElementById("instruction");

const nextButton=document.getElementById("nextLevel");

const area=document.getElementById("gameArea");

let score=0;

let stars=0;

let level=1;

let time=60;

function randomPosition(){

const x=Math.random()*(area.clientWidth-90);

const y=Math.random()*(area.clientHeight-90);

target.style.left=x+"px";

target.style.top=y+"px";

}

randomPosition();

target.addEventListener("click",()=>{

if(level!==1)return;

score++;

scoreText.textContent=score;

target.classList.add("success");

setTimeout(()=>{

target.classList.remove("success");

},200);

if(score%5===0){

stars++;

starText.textContent=stars+" ⭐";

}

randomPosition();

if(score>=20){

instruction.textContent="Excellent!";

nextButton.style.display="inline-flex";

target.style.display="none";

}

});

nextButton.onclick = () => {

    level++;

    levelText.textContent = level;

    nextButton.style.display = "none";

    switch(level){

        case 2:
            instruction.textContent = "Pop the balloons!";
            startBalloonGame();
            break;

        case 3:
            instruction.textContent = "Double Click the Box!";
            startDoubleClickGame();
            break;
        
        case 4:
            instruction.textContent="Drag the correct shape.";
            startDragGame();
            break;

        case 5:
            instruction.textContent ="Match the colors.";
            startColorGame();
            break;

        default:
            instruction.textContent = "More levels coming soon!";
    }

};

const countdown=setInterval(()=>{

time--;

timerText.textContent=time;

if(time<=0){

clearInterval(countdown);

target.style.display="none";

alert("Session Complete!");

saveProgress();

}

},1000);

function saveProgress(){

    let student =
        JSON.parse(
            localStorage.getItem("currentStudent")
        );

    student.stars += stars;

    student.progress =
        Math.min(student.progress + 10,100);

    localStorage.setItem(
        "currentStudent",
        JSON.stringify(student)
    );

}

function startBalloonGame(){

    const container =
        document.getElementById("balloonContainer");

    let popped = 0;

    const colors = [

        "#EF4444",
        "#3B82F6",
        "#22C55E",
        "#F59E0B",
        "#8B5CF6",
        "#EC4899"

    ];

    const createBalloon = ()=>{

        const balloon =
            document.createElement("div");

        balloon.className = "balloon";

        balloon.style.left =
            Math.random()*85 + "%";

        balloon.style.bottom = "-120px";

        balloon.style.background =
            colors[
                Math.floor(
                    Math.random()*colors.length
                )
            ];

        balloon.style.animationDuration =
            (4 + Math.random()*3) + "s";

        balloon.onclick = ()=>{

            balloon.classList.add("pop");

            score++;

            popped++;

            scoreText.textContent = score;

            if(score % 5 === 0){

                stars++;

                starText.textContent =
                    stars + " ⭐";

            }

            setTimeout(()=>{

                balloon.remove();

            },200);

            if(popped >= 20){

                finishBalloonGame();

            }

        };

        balloon.addEventListener(
            "animationend",
            ()=>{

                balloon.remove();

            }
        );

        container.appendChild(balloon);

    };

    const generator =
        setInterval(createBalloon,700);

    function finishBalloonGame(){

        clearInterval(generator);

        container.innerHTML="";

        instruction.textContent =
            "Amazing! Balloon Game Complete 🎉";

        studentReward();

    }

}

function studentReward(){

    saveProgress();

    setTimeout(()=>{

        alert(

`Excellent Work!

⭐ Stars Earned : ${stars}

Score : ${score}

Level Complete 🎉`

        );

    },500);

}


function startDoubleClickGame(){

    const container =
        document.getElementById("balloonContainer");

    container.innerHTML="";

    let completed=0;

    createBox();

    function createBox(){

        container.innerHTML="";

        const box=document.createElement("div");

        box.className="double-box";

        box.textContent="Double Click";

        box.style.left=
            Math.random()*70+"%";

        box.style.top=
            Math.random()*70+"%";

        box.ondblclick=()=>{

            completed++;

            score++;

            scoreText.textContent=score;

            box.classList.add("double-success");

            if(score%5===0){

                stars++;

                starText.textContent=
                    stars+" ⭐";

            }

            const messages=[
"Great Job! 🌟",
"Excellent! 🎉",
"Well Done! 👏",
"Awesome! ⭐",
"You Can Do It! 💙"
];

instruction.textContent=
messages[
Math.floor(Math.random()*messages.length)
];

            setTimeout(()=>{

                if(completed>=10){

                    finishDoubleGame();

                }
                else{

                    createBox();

                }

            },300);

        };

        container.appendChild(box);

    }

    function finishDoubleGame(){

        container.innerHTML="";

        instruction.textContent=
            "Excellent! You finished the Double Click Challenge.";

        saveProgress();

        nextButton.style.display="inline-flex";

    }

}


function startDragGame(){

const dragContainer=
document.getElementById("dragContainer");

dragContainer.style.display="block";

const shapeArea=
document.getElementById("shapeArea");

const dropArea=
document.getElementById("dropArea");

shapeArea.innerHTML="";

dropArea.innerHTML="Drop Here";

const shapes=[

"circle",

"square",

"triangle"

];

const answer=
shapes[Math.floor(Math.random()*3)];

dropArea.dataset.answer=answer;

dropArea.innerHTML=
"Drop "+answer;

shapes.forEach(type=>{

const shape=
document.createElement("div");

shape.className=
"shape "+type;

shape.draggable=true;

shape.dataset.type=type;

shape.addEventListener("dragstart",e=>{

e.dataTransfer.setData(

"text",

type

);

});

shapeArea.appendChild(shape);

});

dropArea.addEventListener("dragover",e=>{

e.preventDefault();

});

dropArea.addEventListener("drop",e=>{

e.preventDefault();

const dragged=

e.dataTransfer.getData("text");

if(dragged===answer){

dropArea.innerHTML="✅ Great Job!";

score++;

scoreText.textContent=score;

if(score%5===0){

stars++;

starText.textContent=
stars+" ⭐";

}

setTimeout(()=>{

startDragGame();

},800);

}
else{

dropArea.innerHTML=
"❌ Try Again";

}

});

}


function startColorGame(){

    const container =
        document.getElementById("colorContainer");

    container.style.display = "block";

    const targets =
        document.getElementById("colorTargets");

    const objects =
        document.getElementById("colorObjects");

    targets.innerHTML = "";

    objects.innerHTML = "";

    const colors = [

        "red",

        "blue",

        "green"

    ];

    colors.forEach(color=>{

        const target =
            document.createElement("div");

        target.className =
            "color-target";

        target.dataset.color =
            color;

        target.style.background =
            color;

        target.style.opacity = ".25";

        target.addEventListener("dragover",e=>{

            e.preventDefault();

        });

        target.addEventListener("drop",e=>{

            e.preventDefault();

            const dragged =
                e.dataTransfer.getData("color");

            if(dragged===color){

                target.style.opacity="1";

                score++;

                scoreText.textContent=score;

                if(score%5===0){

                    stars++;

                    starText.textContent=
                        stars+" ⭐";

                }

                showPraise();

            }

        });

        targets.appendChild(target);

    });

    colors
        .sort(()=>Math.random()-0.5)
        .forEach(color=>{

            const obj =
                document.createElement("div");

            obj.className =
                "color-object "+color;

            obj.draggable = true;

            obj.addEventListener("dragstart",e=>{

                e.dataTransfer.setData(
                    "color",
                    color
                );

            });

            objects.appendChild(obj);

        });

}


function showPraise(){

    const messages=[

        "🌟 Great Job!",

        "🎉 Excellent!",

        "👏 Fantastic!",

        "💙 Well Done!",

        "😊 Keep Going!"

    ];

    instruction.textContent =
        messages[
            Math.floor(
                Math.random()*messages.length
            )
        ];

}