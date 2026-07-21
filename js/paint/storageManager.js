"use strict";

/* ==========================================================
   STORAGE MANAGER
   Paint Studio
========================================================== */

const StorageManager = {

    keys:{

        student:"paint_student",

        progress:"paint_progress",

        gallery:"paint_gallery",

        rewards:"paint_rewards",

        settings:"paint_settings",

        teacher:"paint_teacher"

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

function clearPaintStorage(){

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

function getStudent(){

    return loadData(

        StorageManager.keys.student

    );

}

function saveLessonProgress(progress){

    saveData(

        StorageManager.keys.progress,

        progress

    );

}

function getLessonProgress(){

    return loadData(

        StorageManager.keys.progress

    ) || [];

}

function completeLesson(id){

    const progress=

        getLessonProgress();

    if(

        !progress.includes(id)

    ){

        progress.push(id);

    }

    saveLessonProgress(progress);

}

function saveDrawing(image){

    const gallery=

        loadData(

            StorageManager.keys.gallery

        ) || [];

    gallery.push({

        id:Date.now(),

        student:

        PaintStudio.currentStudent.name,

        image,

        date:

        new Date()

        .toLocaleString()

    });

    saveData(

        StorageManager.keys.gallery,

        gallery

    );

}

function getGallery(){

    return loadData(

        StorageManager.keys.gallery

    ) || [];

}

function deleteDrawing(id){

    let gallery=

        getGallery();

    gallery=

        gallery.filter(

            item=>item.id!==id

        );

    saveData(

        StorageManager.keys.gallery,

        gallery

    );

}

function saveRewards(){

    saveData(

        StorageManager.keys.rewards,

        RewardManager

    );

}

function loadRewards(){

    return loadData(

        StorageManager.keys.rewards

    );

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

function saveTeacherReport(report){

    const reports=

    loadData(

        StorageManager.keys.teacher

    ) || [];

    reports.push(report);

    saveData(

        StorageManager.keys.teacher,

        reports

    );

}

function getTeacherReports(){

    return loadData(

        StorageManager.keys.teacher

    ) || [];

}

function exportStudentData(){

    const data={

        student:getStudent(),

        progress:getLessonProgress(),

        rewards:loadRewards(),

        gallery:getGallery(),

        settings:loadSettings()

    };

    const blob=

    new Blob(

        [

            JSON.stringify(

                data,

                null,

                4

            )

        ],

        {

            type:"application/json"

        }

    );

    const url=

    URL.createObjectURL(blob);

    const link=

    document.createElement("a");

    link.href=url;

    link.download="student-data.json";

    link.click();

}

function importStudentData(file){

    const reader=

    new FileReader();

    reader.onload=e=>{

        const data=

        JSON.parse(

            e.target.result

        );

        saveStudent(

            data.student

        );

        saveLessonProgress(

            data.progress

        );

        saveData(

            StorageManager.keys.rewards,

            data.rewards

        );

        saveData(

            StorageManager.keys.gallery,

            data.gallery

        );

        saveSettings(

            data.settings

        );

    };

    reader.readAsText(file);

}