/* ==========================================================
   TEACHER DASHBOARD CONTROLLER
   Autism Learning Hub
========================================================== */

const Teacher={

    initialized:false

};

/* ==========================================================
   INITIALIZE
========================================================== */

Teacher.init=function(){

    if(this.initialized){

        return;

    }

    this.initialized=true;

    StudentStorage.init();

    StudentManager.init();

    ActivityManager.init();

    ReportManager.init();

    this.loadDashboard();

    this.bindEvents();

};

/* ==========================================================
   LOAD DASHBOARD
========================================================== */

Teacher.loadDashboard=function(){

    StudentManager.refresh();

    StudentManager.updateStatistics();

    ActivityManager.refresh();

    this.updateAnalytics();

};

/* ==========================================================
   UPDATE ANALYTICS
========================================================== */

Teacher.updateAnalytics=function(){

    const students=

    StudentStorage.getAll();

    let progress=0;

    let completed=0;

    let stars=0;

    students.forEach(student=>{

        progress+=

            student.progress.mouse+

            student.progress.paint+

            student.progress.keyboard+

            student.progress.listening;

        completed+=

            student.completedActivities;

        stars+=

            student.stars;

    });

    const average=

    students.length

    ?

    Math.round(

        progress/

        (

            students.length*4

        )

    )

    :

    0;

    document.getElementById(

        "averageProgress"

    ).textContent=

    average+"%";

    document.getElementById(

        "activeStudents"

    ).textContent=

    students.length;

    document.getElementById(

        "completedActivities"

    ).textContent=

    completed;

    document.getElementById(

        "teacherStars"

    ).textContent=

    stars;

};  

/* ==========================================================
   REFRESH DASHBOARD
========================================================== */

Teacher.refresh=function(){

    StudentManager.refresh();

    ActivityManager.refresh();

    this.updateAnalytics();

};

/* ==========================================================
   SEARCH
========================================================== */

Teacher.search=function(keyword){

    StudentManager.search(

        keyword

    );

};

/* ==========================================================
   UPDATE COUNTERS
========================================================== */

Teacher.updateCounters=function(){

    const stats=

    StudentStorage.statistics();

    document.getElementById(

        "studentCount"

    ).textContent=

    stats.total;

    document.getElementById(

        "teacherStars"

    ).textContent=

    stats.totalStars;

    document.getElementById(

        "teacherRewards"

    ).textContent=

        stats.totalBadges+

        stats.totalTrophies;

};

/* ==========================================================
   REFRESH
========================================================== */

Teacher.handleRefresh=function(){

    this.refresh();

    alert(

        "Dashboard refreshed successfully."

    );

};

/* ==========================================================
   EXPORT REPORT
========================================================== */

Teacher.exportReport=function(){

    ReportManager.exportJSON();

};

/* ==========================================================
   PRINT
========================================================== */

Teacher.print=function(){

    ReportManager.print();

};  

/* ==========================================================
   RESET
========================================================== */

Teacher.reset=function(){

    if(

        !confirm(

            "Reset all student data?"

        )

    ){

        return;

    }

    StudentStorage.reset();

    this.refresh();

};

/* ==========================================================
   NOTIFICATION
========================================================== */

Teacher.notify=function(

    message,

    type="success"

){

    console.log(

        `[${type.toUpperCase()}] ${message}`

    );

};

/* ==========================================================
   EVENTS
========================================================== */

Teacher.bindEvents=function(){

    document

    .getElementById(

        "refreshTeacher"

    )

    ?.addEventListener(

        "click",

        ()=>this.handleRefresh()

    );

    document

    .getElementById(

        "exportReport"

    )

    ?.addEventListener(

        "click",

        ()=>this.exportReport()

    );

    document

    .getElementById(

        "printReport"

    )

    ?.addEventListener(

        "click",

        ()=>this.print()

    );

    document

    .getElementById(

        "resetProgress"

    )

    ?.addEventListener(

        "click",

        ()=>this.reset()

    );

};

/* ==========================================================
   DESTROY
========================================================== */

Teacher.destroy=function(){

    this.initialized=false;

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Teacher.init();

    }

);