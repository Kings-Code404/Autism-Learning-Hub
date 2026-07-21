"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Storage Manager
========================================================== */

const StorageManager = {

    keys:{

        student:"mouse_student",

        lessons:"mouse_lessons",

        rewards:"mouse_rewards",

        assessment:"mouse_assessment",

        settings:"mouse_settings",

        reports:"mouse_reports"

    }

};

function saveData(key,data){

    try{

        localStorage.setItem(

            key,

            JSON.stringify(data)

        );

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

}

function loadData(key){

    try{

        const data=

            localStorage.getItem(key);

        if(!data){

            return null;

        }

        return JSON.parse(data);

    }

    catch(error){

        console.error(error);

        return null;

    }

}

function removeData(key){

    localStorage.removeItem(key);

}

function clearModuleData(){

    Object.values(

        StorageManager.keys

    ).forEach(key=>{

        localStorage.removeItem(key);

    });

}

function saveStudent(student){

    saveData(

        StorageManager.keys.student,

        student

    );

}

function loadStudentProfile(){

    return loadData(

        StorageManager.keys.student

    );

}

function saveLessonProgressData(progress){

    saveData(

        StorageManager.keys.lessons,

        progress

    );

}

function loadLessonProgressData(){

    return loadData(

        StorageManager.keys.lessons

    );

}

function saveRewardData(rewards){

    saveData(

        StorageManager.keys.rewards,

        rewards

    );

}

function loadRewardData(){

    return loadData(

        StorageManager.keys.rewards

    );

}

function saveAssessment(result){

    let reports=

        loadAssessmentHistory();

    reports.push(result);

    saveData(

        StorageManager.keys.assessment,

        reports

    );

}

function loadAssessmentHistory(){

    return loadData(

        StorageManager.keys.assessment

    ) || [];

}

function saveTeacherReport(report){

    let reports=

        loadTeacherReports();

    reports.push(report);

    saveData(

        StorageManager.keys.reports,

        reports

    );

}

function loadTeacherReports(){

    return loadData(

        StorageManager.keys.reports

    ) || [];

}

function saveSettings(settings){

    saveData(

        StorageManager.keys.settings,

        settings

    );

}

function loadSettings(){

    return loadData(

        StorageManager.keys.settings

    );

}

function exportStudentData(){

    return{

        student:

        loadStudentProfile(),

        lessons:

        loadLessonProgressData(),

        rewards:

        loadRewardData(),

        assessments:

        loadAssessmentHistory(),

        reports:

        loadTeacherReports(),

        settings:

        loadSettings()

    };

}

function importStudentData(data){

    if(data.student){

        saveStudent(data.student);

    }

    if(data.lessons){

        saveLessonProgressData(data.lessons);

    }

    if(data.rewards){

        saveRewardData(data.rewards);

    }

    if(data.assessments){

        saveData(

            StorageManager.keys.assessment,

            data.assessments

        );

    }

    if(data.reports){

        saveData(

            StorageManager.keys.reports,

            data.reports

        );

    }

    if(data.settings){

        saveSettings(data.settings);

    }

}

function createBackup(){

    const backup={

        created:new Date(),

        module:"Mouse Practice",

        version:"1.0",

        data:exportStudentData()

    };

    return JSON.stringify(

        backup,

        null,

        2

    );

}

function restoreBackup(json){

    try{

        const backup=

            JSON.parse(json);

        importStudentData(

            backup.data

        );

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

}

function getStorageStatistics(){

    return{

        lessons:

        loadLessonProgressData(),

        rewards:

        loadRewardData(),

        assessments:

        loadAssessmentHistory().length,

        reports:

        loadTeacherReports().length

    };

}