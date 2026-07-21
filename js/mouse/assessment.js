"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Mouse Practice
   Assessment Engine
========================================================== */

const Assessment = {

    active:false,

    started:false,

    completed:false,

    startTime:0,

    endTime:0,

    totalScore:0,

    maxScore:100,

    report:null

};

function startAssessment(){

    Assessment.active = true;

    Assessment.started = true;

    Assessment.completed = false;

    Assessment.startTime = Date.now();

    showToast("Assessment Started");

}

function finishAssessment(){

    Assessment.active = false;

    Assessment.completed = true;

    Assessment.endTime = Date.now();

    Assessment.report = generateAssessment();

    saveAssessment(

        Assessment.report

    );

    saveTeacherReport(

        Assessment.report

    );

    showAssessmentResult();

}

function generateAssessment(){

    const cursor =

        getCursorReport();

    const click =

        getClickReport();

    const drag =

        getDragReport();

    const reward =

        getRewardReport();

    const score =

        calculateOverallScore(

            cursor,

            click,

            drag

        );

    return{

        student:

            MousePractice.currentStudent.name,

        date:

            new Date(),

        score:

            score,

        grade:

            calculateGrade(score),

        cursor:

            cursor,

        click:

            click,

        drag:

            drag,

        rewards:

            reward,

        duration:

            getAssessmentTime(),

        recommendation:

            generateRecommendation(score)

    };

}

function calculateOverallScore(

    cursor,

    click,

    drag

){

    let score = 0;

    score += cursor.accuracy * 0.30;

    score += click.accuracy * 0.40;

    score += drag.accuracy * 0.30;

    return Math.round(score);

}

function calculateGrade(score){

    if(score >= 90){

        return "A+";

    }

    if(score >= 80){

        return "A";

    }

    if(score >= 70){

        return "B";

    }

    if(score >= 60){

        return "C";

    }

    return "Needs Practice";

}

function generateRecommendation(score){

    if(score >= 90){

        return "Excellent mouse control. Ready for advanced lessons.";

    }

    if(score >= 75){

        return "Good performance. Continue practicing for better accuracy.";

    }

    if(score >= 60){

        return "Practice cursor movement and clicking activities.";

    }

    return "Repeat beginner mouse lessons before progressing.";

}

function getAssessmentTime(){

    return Math.floor(

        (

            Assessment.endTime -

            Assessment.startTime

        ) / 1000

    );

}

function showAssessmentResult(){

    const report =

        Assessment.report;

    openModal(

        "Assessment Complete",

        `

        Score : ${report.score}/100

        <br><br>

        Grade : ${report.grade}

        <br><br>

        ${report.recommendation}

        `

    );

}

function getAssessmentReport(){

    return Assessment.report;

}

function resetAssessment(){

    Assessment.active = false;

    Assessment.started = false;

    Assessment.completed = false;

    Assessment.startTime = 0;

    Assessment.endTime = 0;

    Assessment.totalScore = 0;

    Assessment.report = null;

}

function getTeacherSummary(){

    if(!Assessment.report){

        return null;

    }

    return{

        student:

            Assessment.report.student,

        grade:

            Assessment.report.grade,

        score:

            Assessment.report.score,

        cursorAccuracy:

            Assessment.report.cursor.accuracy,

        clickAccuracy:

            Assessment.report.click.accuracy,

        dragAccuracy:

            Assessment.report.drag.accuracy,

        duration:

            Assessment.report.duration

    };

}

function getParentSummary(){

    if(!Assessment.report){

        return null;

    }

    return{

        stars:

            RewardManager.stars,

        level:

            RewardManager.level,

        grade:

            Assessment.report.grade,

        recommendation:

            Assessment.report.recommendation

    };

}

function exportAssessmentForAI(){

    return{

        module:"Mouse Practice",

        version:"1.0",

        report:getAssessmentReport(),

        cursor:getCursorReport(),

        click:getClickReport(),

        drag:getDragReport(),

        rewards:getRewardReport()

    };

}