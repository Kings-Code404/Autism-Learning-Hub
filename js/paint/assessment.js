"use strict";

/* ==========================================================
   ASSESSMENT MANAGER
   Paint Studio
========================================================== */

const AssessmentManager = {

    currentTask: 0,

    score: 0,

    totalStars: 0,

    startTime: null,

    endTime: null,

    results: [],

    completed: false

};

const assessmentTasks = [

{
    id:1,
    name:"Draw Circle",
    type:"draw",
    shape:"circle",
    stars:5
},

{
    id:2,
    name:"Draw Square",
    type:"draw",
    shape:"square",
    stars:5
},

{
    id:3,
    name:"Draw Triangle",
    type:"draw",
    shape:"triangle",
    stars:5
},

{
    id:4,
    name:"Color Shape",
    type:"color",
    color:"red",
    stars:5
},

{
    id:5,
    name:"Erase Shape",
    type:"erase",
    stars:5
},

{
    id:6,
    name:"Free Drawing",
    type:"creative",
    stars:10
}

];

function startAssessment(){

    AssessmentManager.currentTask = 0;

    AssessmentManager.score = 0;

    AssessmentManager.totalStars = 0;

    AssessmentManager.results = [];

    AssessmentManager.completed = false;

    AssessmentManager.startTime = Date.now();

    loadAssessmentTask();

}

function loadAssessmentTask(){

    const task =

    assessmentTasks[

        AssessmentManager.currentTask

    ];

    if(!task){

        finishAssessment();

        return;

    }

    document.getElementById(

        "lessonTitle"

    ).textContent="Assessment";

    document.getElementById(

        "lessonInstruction"

    ).textContent=task.name;

}

function completeAssessmentTask(correct){

    const task =

    assessmentTasks[

        AssessmentManager.currentTask

    ];

    AssessmentManager.results.push({

        task:task.name,

        success:correct,

        stars:correct ? task.stars : 0

    });

    if(correct){

        AssessmentManager.score++;

        AssessmentManager.totalStars += task.stars;

    }

    AssessmentManager.currentTask++;

    loadAssessmentTask();

}

function finishAssessment(){

    AssessmentManager.completed = true;

    AssessmentManager.endTime = Date.now();

    rewardStudent(

        AssessmentManager.totalStars,

        "Assessment Completed!"

    );

    generateAssessmentReport();

}

function getAssessmentTime(){

    return Math.floor(

        (

            AssessmentManager.endTime-

            AssessmentManager.startTime

        )/1000

    );

}

function getAssessmentPercentage(){

    return Math.round(

        (

            AssessmentManager.score/

            assessmentTasks.length

        )*100

    );

}

function calculateSkills(){

    return{

        drawing:90,

        coloring:95,

        erasing:85,

        creativity:80,

        mouseControl:88,

        concentration:92

    };

}

function generateAssessmentReport(){

    const report={

        student:

        PaintStudio.currentStudent.name,

        date:

        new Date().toLocaleDateString(),

        score:

        AssessmentManager.score,

        percentage:

        getAssessmentPercentage(),

        stars:

        AssessmentManager.totalStars,

        time:

        getAssessmentTime(),

        skills:

        calculateSkills(),

        results:

        AssessmentManager.results

    };

    saveTeacherReport(report);

    showAssessmentPopup(report);

}

function showAssessmentPopup(report){

    const modal =

    document.getElementById(

        "rewardModal"

    );

    modal.style.display="flex";

    document.getElementById(

        "rewardText"

    ).innerHTML=`

        <h2>Assessment Complete</h2>

        <p>Score : ${report.score}</p>

        <p>Percentage : ${report.percentage}%</p>

        <p>Stars : ${report.stars}</p>

    `;

}

function getRecommendation(percent){

    if(percent>=90)

        return "Excellent. Ready for the next level.";

    if(percent>=75)

        return "Very Good. Continue practicing.";

    if(percent>=50)

        return "Needs more guided practice.";

    return "Requires one-to-one support.";
}