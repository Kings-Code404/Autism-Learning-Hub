/* ==========================================================
   ACTIVITY MANAGER
   Autism Learning Hub
========================================================== */

const ActivityManager={

    activities:[

        "mouse",

        "paint",

        "keyboard",

        "listening"

    ]

};

/* ==========================================================
   INITIALIZE
========================================================== */

ActivityManager.init=function(){

    this.bindEvents();

    this.renderProgressTable();

};

/* ==========================================================
   ASSIGN ACTIVITY
========================================================== */

ActivityManager.assign=function(){

    const studentId=

    document.getElementById(

        "studentSelect"

    ).value;

    const module=

    document.getElementById(

        "moduleSelect"

    ).value;

    if(

        !studentId||

        !module

    ){

        alert(

            "Please select a student and a module."

        );

        return;

    }

    const student=

    StudentStorage.find(

        studentId

    );

    if(!student){

        return;

    }

    student.currentActivity=

    module;

    StudentStorage.update(

        studentId,

        student

    );

    alert(

        `${student.name} has been assigned the ${module} activity.`

    );

    this.renderProgressTable();

};

/* ==========================================================
   COMPLETE ACTIVITY
========================================================== */

ActivityManager.complete=function(

    studentId,

    module

){

    const student=

    StudentStorage.find(

        studentId

    );

    if(!student){

        return;

    }

    student.progress[module]=100;

    student.completedActivities++;

    student.stars+=10;

    StudentStorage.update(

        studentId,

        student

    );

    this.checkRewards(

        student

    );

    this.renderProgressTable();

};

/* ==========================================================
   UPDATE PROGRESS
========================================================== */

ActivityManager.updateProgress=function(

    studentId,

    module,

    progress

){

    const student=

    StudentStorage.find(

        studentId

    );

    if(!student){

        return;

    }

    student.progress[module]=

    progress;

    StudentStorage.update(

        studentId,

        student

    );

    this.renderProgressTable();

};

/* ==========================================================
   GIVE STARS
========================================================== */

ActivityManager.giveStars=function(

    studentId,

    stars

){

    StudentStorage.addStars(

        studentId,

        stars

    );

    StudentManager.updateStatistics();

    this.renderProgressTable();

};

/* ==========================================================
   CHECK REWARDS
========================================================== */

ActivityManager.checkRewards=function(

    student

){

    if(

        student.completedActivities>=5

    ){

        StudentStorage.addBadge(

            student.id,

            "Beginner"

        );

    }

    if(

        student.completedActivities>=20

    ){

        StudentStorage.addBadge(

            student.id,

            "Advanced"

        );

    }

    if(

        student.stars>=500

    ){

        StudentStorage.addTrophy(

            student.id,

            "Gold Trophy"

        );

    }

};

/* ==========================================================
   RENDER PROGRESS TABLE
========================================================== */

ActivityManager.renderProgressTable=function(){

    const table=

    document.getElementById(

        "progressTable"

    );

    if(!table){

        return;

    }

    table.innerHTML="";

    const students=

    StudentStorage.getAll();

    students.forEach(student=>{

        const row=

        document.createElement(

            "tr"

        );

        row.innerHTML=`

            <td>

                ${student.name}

            </td>

            <td>

                ${student.progress.mouse}%

            </td>

            <td>

                ${student.progress.paint}%

            </td>

            <td>

                ${student.progress.keyboard}%

            </td>

            <td>

                ${student.progress.listening}%

            </td>

            <td>

                ⭐ ${student.stars}

            </td>

        `;

        table.appendChild(

            row

        );

    });

};

/* ==========================================================
   UPDATE ANALYTICS
========================================================== */

ActivityManager.updateAnalytics=function(){

    const students=

    StudentStorage.getAll();

    let totalProgress=0;

    let completed=0;

    students.forEach(student=>{

        totalProgress+=

            student.progress.mouse+

            student.progress.paint+

            student.progress.keyboard+

            student.progress.listening;

        completed+=

            student.completedActivities;

    });

    const avg=

    students.length?

    Math.round(

        totalProgress/

        (students.length*4)

    ):0;

    document.getElementById(

        "averageProgress"

    ).textContent=

    avg+"%";

    document.getElementById(

        "activeStudents"

    ).textContent=

    students.length;

    document.getElementById(

        "completedActivities"

    ).textContent=

    completed;

    document.getElementById(

        "activityCount"

    ).textContent=

    completed;

    document.getElementById(

        "successRate"

    ).textContent=

    avg+"%";

};

/* ==========================================================
   REFRESH
========================================================== */

ActivityManager.refresh=function(){

    this.renderProgressTable();

    this.updateAnalytics();

    StudentManager.updateStatistics();

};

/* ==========================================================
   REWARD BUTTONS
========================================================== */

ActivityManager.rewardStudent=function(

    type

){

    const id=

    StudentManager.selectedStudent;

    if(!id){

        alert(

            "Please select a student."

        );

        return;

    }

    switch(type){

        case "stars":

            StudentStorage.addStars(

                id,

                10

            );

            break;

        case "badge":

            StudentStorage.addBadge(

                id,

                "Teacher Award"

            );

            break;

        case "trophy":

            StudentStorage.addTrophy(

                id,

                "Teacher Trophy"

            );

            break;

    }

    StudentManager.refresh();

    this.refresh();

};

/* ==========================================================
   EVENTS
========================================================== */

ActivityManager.bindEvents=function(){

    document

    .getElementById(

        "assignActivity"

    )

    ?.addEventListener(

        "click",

        ()=>this.assign()

    );

    document

    .getElementById(

        "giveStars"

    )

    ?.addEventListener(

        "click",

        ()=>this.rewardStudent(

            "stars"

        )

    );

    document

    .getElementById(

        "giveBadge"

    )

    ?.addEventListener(

        "click",

        ()=>this.rewardStudent(

            "badge"

        )

    );

    document

    .getElementById(

        "giveTrophy"

    )

    ?.addEventListener(

        "click",

        ()=>this.rewardStudent(

            "trophy"

        )

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        ActivityManager.init();

        ActivityManager.refresh();

    }

);