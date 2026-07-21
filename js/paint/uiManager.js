"use strict";

/* ==========================================================
   UI MANAGER
   Paint Studio
========================================================== */

const UIManager = {

    loading:false,

    toastTimer:null,

    modalOpen:false

};

function initializeUI(){

    initializeProgressBar();

    initializeModal();

    initializeAccessibility();

    initializeAnimations();

}

function setLesson(title,instruction){

    document.getElementById("lessonTitle").textContent =
        title;

    document.getElementById("lessonInstruction").textContent =
        instruction;

}

function initializeProgressBar(){

    updateProgressBar(0);

}

function updateProgressBar(percent){

    document.getElementById("lessonProgress")
        .style.width = percent + "%";

}

function updateStudentCard(student){

    document.getElementById("studentStars").textContent =
        student.stars;

    document.getElementById("studentLevel").textContent =
        student.level;

}

function showToast(message,type="success"){

    let toast = document.getElementById("toast");

    if(!toast){

        toast = document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.className = "toast " + type;

    toast.innerHTML = message;

    toast.classList.add("show");

    clearTimeout(UIManager.toastTimer);

    UIManager.toastTimer = setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

}

function showLoading(message="Loading..."){

    const loader = document.getElementById("loadingScreen");

    if(loader){

        loader.style.display="flex";

        loader.querySelector("span").textContent=message;

    }

}

function hideLoading(){

    const loader =

        document.getElementById("loadingScreen");

    if(loader){

        loader.style.display="none";

    }

}

function initializeModal(){

    const modal =

        document.getElementById("rewardModal");

    if(modal){

        modal.style.display="none";

    }

}

function openModal(title,message){

    const modal =

    document.getElementById(

        "rewardModal"

    );

    document.getElementById(

        "rewardText"

    ).innerHTML=`

        <h2>${title}</h2>

        <p>${message}</p>

    `;

    modal.style.display="flex";

}

function closeModal(){

    document.getElementById(

        "rewardModal"

    ).style.display="none";

}

function animateStars(){

    const stars =

    document.getElementById(

        "studentStars"

    );

    stars.classList.add("bounce");

    setTimeout(()=>{

        stars.classList.remove("bounce");

    },800);

}

function celebrate(){

    for(let i=0;i<100;i++){

        const piece =

        document.createElement("div");

        piece.className="confetti";

        piece.style.left=

            Math.random()*100+"vw";

        piece.style.animationDelay=

            Math.random()*2+"s";

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },3000);

    }

}

function initializeAccessibility(){

    document.body.classList.add(

        "high-contrast"

    );

}

function changeTheme(theme){

    document.body.dataset.theme=theme;

}

function playSound(name){

    const audio=

    new Audio(

        "../assets/sounds/"+

        name+".mp3"

    );

    audio.play();

}

function setAvatarMood(type){

    const avatar=

    document.getElementById(

        "teacherAvatar"

    );

    avatar.src=

    "../assets/avatar/"+

    type+".png";

}

function updateTaskList(tasks){

    const list=

    document.getElementById(

        "taskList"

    );

    list.innerHTML="";

    tasks.forEach(task=>{

        const item=

        document.createElement("div");

        item.className="task";

        item.textContent=task;

        list.appendChild(item);

    });

}

function finishLessonUI(){

    celebrate();

    animateStars();

    playSound("finish");

    openModal(

        "Excellent!",

        "Lesson Completed!"

    );

}

const motivationalQuotes=[

"You can do it!",

"Every drawing is special!",

"Practice makes progress!",

"Keep smiling and drawing!",

"You are an amazing artist!"

];

function showDailyQuote(){

    const random=

    motivationalQuotes[

        Math.floor(

            Math.random()

            *

            motivationalQuotes.length

        )

    ];

    showToast(random);

}