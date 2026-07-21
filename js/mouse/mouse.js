"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Mouse Practice
   Main Controller
========================================================== */

const MousePractice = {

    initialized: false,

    currentStudent: null,

    currentLesson: 1,

    totalLessons: 10,

    currentLevel: 1,

    score: 0,

    stars: 0,

    attempts: 0,

    completed: false,

    lessonStarted: false,

    paused: false

};

/* ==========================================================
   APPLICATION START
========================================================== */

document.addEventListener("DOMContentLoaded", initializeApplication);

/* ==========================================================
   INITIALIZE
========================================================== */

function initializeApplication(){

    showLoading("Loading Mouse Practice...");

    loadConfiguration();

    loadStudent();

    initializeManagers();

    initializeButtons();

    initializeLessonMenu();

    updateDashboard();

    startLesson(1);

    hideLoading();

    MousePractice.initialized = true;

}

function loadConfiguration(){

    if(typeof loadConfig === "function"){

        loadConfig();

    }

}

function loadStudent(){

    const student = JSON.parse(

        localStorage.getItem("currentStudent")

    );

    if(student){

        MousePractice.currentStudent = student;

    }else{

        MousePractice.currentStudent={

            id:1,

            name:"Student",

            stars:0,

            level:1,

            progress:[]

        };

    }

}

function initializeManagers(){

    if(typeof initializeUI==="function")

        initializeUI();

    if(typeof initializeRewards==="function")

        initializeRewards();

    if(typeof initializeLessons==="function")

        initializeLessons();

}

function initializeButtons(){

    document

    .getElementById("startBtn")

    ?.addEventListener(

        "click",

        startCurrentLesson

    );

    document

    .getElementById("nextBtn")

    ?.addEventListener(

        "click",

        nextLesson

    );

    document

    .getElementById("resetBtn")

    ?.addEventListener(

        "click",

        resetLesson

    );

}

function initializeLessonMenu(){

    document

    .querySelectorAll("#lessonList li")

    .forEach(item=>{

        item.addEventListener("click",()=>{

            const level=

            Number(

                item.dataset.level

            );

            startLesson(level);

        });

    });

}

function startLesson(level){

    MousePractice.currentLesson = level;

    MousePractice.lessonStarted = true;

    if(typeof loadLesson==="function"){

        loadLesson(level);

    }

    updateLessonMenu();

}

function startCurrentLesson(){

    if(typeof startActivity==="function"){

        startActivity();

    }

}

function nextLesson(){

    if(

        MousePractice.currentLesson

        >=

        MousePractice.totalLessons

    ){

        showToast(

            "🎉 Mouse Practice Completed!"

        );

        return;

    }

    MousePractice.currentLesson++;

    startLesson(

        MousePractice.currentLesson

    );

}

function resetLesson(){

    MousePractice.score=0;

    MousePractice.attempts=0;

    MousePractice.completed=false;

    if(typeof resetActivity==="function"){

        resetActivity();

    }

}

function updateDashboard(){

    document.getElementById(

        "studentStars"

    ).textContent=

    MousePractice.currentStudent.stars;

    document.getElementById(

        "studentLevel"

    ).textContent=

    MousePractice.currentStudent.level;

}

function updateLessonMenu(){

    document

    .querySelectorAll("#lessonList li")

    .forEach(item=>{

        item.classList.remove("active");

    });

    document

    .querySelector(

        `[data-level="${MousePractice.currentLesson}"]`

    )

    ?.classList

    .add("active");

}

function completeLesson(){

    MousePractice.completed = true;

    rewardStudent(

        5,

        "Lesson Completed!"

    );

    showToast(

        "🌟 Excellent Work!"

    );

}

function saveProgress(){

    MousePractice.currentStudent.progress.push(

        MousePractice.currentLesson

    );

    localStorage.setItem(

        "currentStudent",

        JSON.stringify(

            MousePractice.currentStudent

        )

    );

}

function pauseLesson(){

    MousePractice.paused = true;

}

function resumeLesson(){

    MousePractice.paused = false;

}

function finishModule(){

    showToast(

        "🏆 Congratulations! You completed Mouse Practice."

    );

    rewardStudent(

        20,

        "Mouse Practice Finished"

    );

}

function random(min,max){

    return Math.floor(

        Math.random()*(max-min+1)

    )+min;

}

function randomObject(){

    const list=

    MOUSE_CONFIG.objects;

    return list[

        random(

            0,

            list.length-1

        )

    ];

}