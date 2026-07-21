"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Mouse Practice
   Lesson Manager
========================================================== */

const LessonManager = {

    currentLesson: null,

    currentObjective: null,

    lessonProgress: 0,

    completedLessons: [],

    unlockedLessons: [1],

    totalLessons: 10

};

function initializeLessons(){

    loadLessonProgress();

    buildLessonMenu();

}

function loadLesson(id){

    const lesson = MOUSE_CONFIG.lessons.find(

        item => item.id === id

    );

    if(!lesson){

        return;

    }

    LessonManager.currentLesson = lesson;

    LessonManager.lessonProgress = 0;

    updateLessonUI(lesson);

    prepareLesson(lesson);

}

function updateLessonUI(lesson){

    document.getElementById("lessonTitle").textContent =
        lesson.name;

    document.getElementById("lessonInstruction").textContent =
        lesson.description;

    updateProgressBar(0);

}

function prepareLesson(lesson){

    switch(lesson.id){

        case 1:

            prepareCursorLesson();

            break;

        case 2:

            prepareClickLesson();

            break;

        case 3:

            prepareDoubleClickLesson();

            break;

        case 4:

            prepareRightClickLesson();

            break;

        case 5:

            prepareDragLesson();

            break;

        case 6:

            preparePathLesson();

            break;

        case 7:

            prepareMazeLesson();

            break;

        case 8:

            prepareTargetLesson();

            break;

        case 9:

            prepareDesktopLesson();

            break;

        case 10:

            prepareAssessmentLesson();

            break;

    }

}

function startActivity(){

    showToast(

        "Lesson Started!"

    );

    MousePractice.lessonStarted = true;

}

function updateLessonProgress(value){

    LessonManager.lessonProgress += value;

    if(

        LessonManager.lessonProgress > 100

    ){

        LessonManager.lessonProgress = 100;

    }

    updateProgressBar(

        LessonManager.lessonProgress

    );

    if(

        LessonManager.lessonProgress >= 100

    ){

        finishLesson();

    }

}

function finishLesson(){

    const lesson =

        LessonManager.currentLesson;

    rewardStudent(

        lesson.reward,

        lesson.name

    );

    saveCompletedLesson(

        lesson.id

    );

    unlockNextLesson();

    showToast(

        "🎉 Lesson Completed!"

    );

}

function saveCompletedLesson(id){

    if(

        LessonManager.completedLessons.includes(id)

    ){

        return;

    }

    LessonManager.completedLessons.push(id);

    saveLessonProgress();

}

function unlockNextLesson(){

    const next =

        LessonManager.currentLesson.id + 1;

    if(

        next <= LessonManager.totalLessons &&

        !LessonManager.unlockedLessons.includes(next)

    ){

        LessonManager.unlockedLessons.push(next);

    }

    buildLessonMenu();

}

function buildLessonMenu(){

    const menu =

        document.getElementById("lessonList");

    menu.innerHTML = "";

    MOUSE_CONFIG.lessons.forEach(lesson=>{

        const li =

        document.createElement("li");

        li.dataset.level = lesson.id;

        li.textContent = lesson.name;

        if(

            LessonManager.unlockedLessons.includes(

                lesson.id

            )

        ){

            li.addEventListener(

                "click",

                ()=>loadLesson(

                    lesson.id

                )

            );

        }else{

            li.classList.add(

                "locked"

            );

        }

        menu.appendChild(li);

    });

}

function saveLessonProgress(){

    localStorage.setItem(

        "mouseLessons",

        JSON.stringify({

            completed:

            LessonManager.completedLessons,

            unlocked:

            LessonManager.unlockedLessons

        })

    );

}

function loadLessonProgress(){

    const data =

        JSON.parse(

            localStorage.getItem(

                "mouseLessons"

            )

        );

    if(!data){

        return;

    }

    LessonManager.completedLessons =
        data.completed || [];

    LessonManager.unlockedLessons =
        data.unlocked || [1];

}

function resetActivity(){

    LessonManager.lessonProgress = 0;

    updateProgressBar(0);

}

function prepareCursorLesson(){

    CursorEngine.start();

}

function prepareClickLesson(){

    ClickEngine.start();

}

function prepareDoubleClickLesson(){

    ClickEngine.startDoubleClick();

}

function prepareRightClickLesson(){

    ClickEngine.startRightClick();

}

function prepareDragLesson(){

    DragDropEngine.start();

}

function preparePathLesson(){

    CursorEngine.startPath();

}

function prepareMazeLesson(){

    CursorEngine.startMaze();

}

function prepareTargetLesson(){

    ClickEngine.startMovingTargets();

}

function prepareDesktopLesson(){

    ClickEngine.startDesktopSimulation();

}

function prepareAssessmentLesson(){

    startAssessment();

}

function isLessonUnlocked(id){

    return LessonManager.unlockedLessons.includes(id);

}

function isLessonCompleted(id){

    return LessonManager.completedLessons.includes(id);

}

function getOverallProgress(){

    return Math.round(

        (

            LessonManager.completedLessons.length /

            LessonManager.totalLessons

        ) * 100

    );

}