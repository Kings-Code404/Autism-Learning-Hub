"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Keyboard Lesson Manager
========================================================== */

const LessonManager = {

    currentLesson:1,

    lessonProgress:0,

    completedLessons:[],

    lessonStarted:false,

    lessonCompleted:false,

    lessonData:null

};

function initializeLessons(){

    LessonManager.currentLesson = 1;

    LessonManager.lessonProgress = 0;

    LessonManager.completedLessons = [];

    loadLesson(1);

}

function loadLesson(id){

    const lesson = KEYBOARD_CONFIG.lessons.find(

        l => l.id === id

    );

    if(!lesson){

        return;

    }

    LessonManager.currentLesson = id;

    LessonManager.lessonData = lesson;

    LessonManager.lessonStarted = false;

    LessonManager.lessonCompleted = false;

    LessonManager.lessonProgress = 0;

    updateLessonHeader();

    updateProgressBar(0);

    updateLessonList();

}

function updateLessonHeader(){

    document.getElementById(

        "lessonTitle"

    ).textContent =

    LessonManager.lessonData.name;

    document.getElementById(

        "lessonInstruction"

    ).textContent =

    LessonManager.lessonData.description;

}

function updateLessonList(){

    const lessons =

    document.querySelectorAll(

        "#lessonList li"

    );

    lessons.forEach(item=>{

        item.classList.remove(

            "active"

        );

    });

    lessons[

        LessonManager.currentLesson-1

    ].classList.add(

        "active"

    );

}

LessonManager.start = function(){

    this.lessonStarted = true;

    this.lessonCompleted = false;

    launchLessonEngine(

        this.currentLesson

    );

};

LessonManager.reset = function(){

    this.lessonProgress = 0;

    this.lessonStarted = false;

    this.lessonCompleted = false;

    updateProgressBar(0);

};

LessonManager.repeat = function(){

    speak(

        this.lessonData.description

    );

};

LessonManager.complete = function(){

    this.lessonCompleted = true;

    this.lessonStarted = false;

    this.lessonProgress = 100;

    if(

        !this.completedLessons.includes(

            this.currentLesson

        )

    ){

        this.completedLessons.push(

            this.currentLesson

        );

    }

    rewardStudent(

        this.lessonData.reward,

        "Lesson Complete"

    );

    updateProgressBar(100);

    unlockNextLesson();

    showToast(

        "Lesson Completed!"

    );

};

function updateLessonProgress(value){

    LessonManager.lessonProgress = value;

    updateProgressBar(value);

}

function unlockNextLesson(){

    const next =

        LessonManager.currentLesson + 1;

    if(

        next >

        KEYBOARD_CONFIG.lessons.length

    ){

        return;

    }

    const item =

    document.querySelector(

        `#lessonList li[data-level="${next}"]`

    );

    if(item){

        item.classList.remove(

            "locked"

        );

    }

}

function launchLessonEngine(id){

    switch(id){

        case 1:

            KeyEngine.showKeyboard();

            break;

        case 2:

            KeyEngine.findKey();

            break;

        case 3:

            KeyEngine.numberLesson();

            break;

        case 4:

            KeyEngine.specialKeys();

            break;

        case 5:

            KeyEngine.arrowLesson();

            break;

        case 6:

            TypingEngine.letters();

            break;

        case 7:

            TypingEngine.words();

            break;

        case 8:

            TypingEngine.sentences();

            break;

        case 9:

            GameEngine.start();

            break;

        case 10:

            startAssessment();

            break;

    }

}

LessonManager.next = function(){

    if(

        this.currentLesson <

        KEYBOARD_CONFIG.lessons.length

    ){

        loadLesson(

            this.currentLesson + 1

        );

    }

};

LessonManager.previous = function(){

    if(

        this.currentLesson > 1

    ){

        loadLesson(

            this.currentLesson - 1

        );

    }

};

function getLessonStatus(){

    return{

        current:

        LessonManager.currentLesson,

        progress:

        LessonManager.lessonProgress,

        completed:

        LessonManager.lessonCompleted,

        totalCompleted:

        LessonManager.completedLessons.length

    };

}

function saveLessonState(){

    saveLessonProgressData({

        currentLesson:

        LessonManager.currentLesson,

        progress:

        LessonManager.lessonProgress,

        completed:

        LessonManager.completedLessons

    });

}

function restoreLessonState(){

    const state =

        loadLessonProgressData();

    if(!state){

        return;

    }

    LessonManager.currentLesson =

        state.currentLesson;

    LessonManager.lessonProgress =

        state.progress;

    LessonManager.completedLessons =

        state.completed;

    loadLesson(

        LessonManager.currentLesson

    );

}

document.addEventListener(

    "click",

    function(event){

        if(

            event.target.matches(

                "#lessonList li"

            )

        ){

            const level =

            Number(

                event.target.dataset.level

            );

            loadLesson(level);

        }

    }

);