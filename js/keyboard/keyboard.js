"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Keyboard Learning
   Main Controller
========================================================== */

const KeyboardLearning = {

    currentStudent:null,

    currentLesson:1,

    currentLevel:1,

    initialized:false,

    lessonRunning:false,

    completedLessons:[],

    settings:{},

    statistics:{

        totalKeys:0,

        correctKeys:0,

        wrongKeys:0,

        totalTime:0

    }

};

function initializeKeyboardModule(){

    showLoading("Loading Keyboard Module...");

    loadKeyboardConfig();

    initializeStorage();

    initializeRewards();

    initializeUI();

    initializeLessons();

    loadStudent();

    registerEvents();

    updateDashboard();

    hideLoading();

    KeyboardLearning.initialized = true;

    showToast("Keyboard Module Ready!");

}

function loadStudent(){

    const student = loadStudentProfile();

    if(student){

        KeyboardLearning.currentStudent = student;

    }else{

        KeyboardLearning.currentStudent={

            id:Date.now(),

            name:"Student",

            level:1,

            stars:0

        };

        saveStudent(

            KeyboardLearning.currentStudent

        );

    }

    updateStudentCard(

        KeyboardLearning.currentStudent

    );

}

function registerEvents(){

    document

    .getElementById("startBtn")

    .addEventListener(

        "click",

        startLesson

    );

    document

    .getElementById("nextBtn")

    .addEventListener(

        "click",

        nextLesson

    );

    document

    .getElementById("resetBtn")

    .addEventListener(

        "click",

        resetLesson

    );

    document

    .getElementById("repeatBtn")

    .addEventListener(

        "click",

        repeatInstruction

    );

}

function startLesson(){

    if(KeyboardLearning.lessonRunning){

        return;

    }

    KeyboardLearning.lessonRunning=true;

    LessonManager.start(

        KeyboardLearning.currentLesson

    );

}

function completeLesson(){

    KeyboardLearning.lessonRunning=false;

    KeyboardLearning.completedLessons.push(

        KeyboardLearning.currentLesson

    );

    rewardStudent(

        KEYBOARD_CONFIG.lessons[
            KeyboardLearning.currentLesson-1
        ].reward,

        "Lesson Completed"

    );

    updateProgressBar(

        LessonManager.lessonProgress

    );

    updateDashboard();

}

function nextLesson(){

    if(

        KeyboardLearning.currentLesson <

        KEYBOARD_CONFIG.lessons.length

    ){

        KeyboardLearning.currentLesson++;

        LessonManager.load(

            KeyboardLearning.currentLesson

        );

    }else{

        showToast(

            "All lessons completed!"

        );

    }

}

function previousLesson(){

    if(

        KeyboardLearning.currentLesson>1

    ){

        KeyboardLearning.currentLesson--;

        LessonManager.load(

            KeyboardLearning.currentLesson

        );

    }

}

function resetLesson(){

    LessonManager.reset();

    updateProgressBar(0);

    updateScore(0);

    showToast("Lesson Reset");

}

function repeatInstruction(){

    LessonManager.repeat();

}

function updateDashboard(){

    document

    .getElementById("studentStars")

    .textContent=

    RewardManager.stars;

    document

    .getElementById("studentLevel")

    .textContent=

    RewardManager.level;

    document

    .getElementById("badgeCount")

    .textContent=

    RewardManager.badges.length;

    document

    .getElementById("keysLearned")

    .textContent=

    KeyboardLearning.statistics.correctKeys;

}

function updateStatistics(correct){

    KeyboardLearning.statistics.totalKeys++;

    if(correct){

        KeyboardLearning.statistics.correctKeys++;

    }else{

        KeyboardLearning.statistics.wrongKeys++;

    }

}

function getAccuracy(){

    const stats=

        KeyboardLearning.statistics;

    if(stats.totalKeys===0){

        return 100;

    }

    return Math.round(

        (

            stats.correctKeys/

            stats.totalKeys

        )*100

    );

}

function saveKeyboardProgress(){

    saveLessonProgressData({

        lesson:

        KeyboardLearning.currentLesson,

        completed:

        KeyboardLearning.completedLessons,

        statistics:

        KeyboardLearning.statistics

    });

}

function loadKeyboardProgress(){

    const progress=

        loadLessonProgressData();

    if(!progress){

        return;

    }

    KeyboardLearning.currentLesson=

        progress.lesson;

    KeyboardLearning.completedLessons=

        progress.completed;

    KeyboardLearning.statistics=

        progress.statistics;

}

function exitKeyboardModule(){

    saveKeyboardProgress();

    showToast(

        "Progress Saved"

    );

}

document.addEventListener(

    "keydown",

    function(event){

        if(!KeyboardLearning.lessonRunning){

            return;

        }

        KeyEngine.handleKey(

            event.key

        );

    }

);

window.addEventListener(

    "beforeunload",

    function(){

        saveKeyboardProgress();

    }

);

document.addEventListener(

    "DOMContentLoaded",

    function(){

        initializeKeyboardModule();

    }

);