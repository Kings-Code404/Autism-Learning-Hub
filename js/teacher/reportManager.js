/* ==========================================================
   REPORT MANAGER
   Autism Learning Hub
========================================================== */

const ReportManager={

    reports:[]

};

/* ==========================================================
   INITIALIZE
========================================================== */

ReportManager.init=function(){

    this.bindEvents();

};

/* ==========================================================
   STUDENT SUMMARY
========================================================== */

ReportManager.generateStudentSummary=function(){

    const students=

    StudentStorage.getAll();

    return students.map(student=>({

        id:student.id,

        name:student.name,

        age:student.age,

        gender:student.gender,

        stars:student.stars,

        badges:student.badges.length,

        trophies:student.trophies.length,

        completedActivities:

        student.completedActivities,

        mouse:

        student.progress.mouse,

        paint:

        student.progress.paint,

        keyboard:

        student.progress.keyboard,

        listening:

        student.progress.listening

    }));

};

/* ==========================================================
   OVERALL STATISTICS
========================================================== */

ReportManager.statistics=function(){

    const students=

    StudentStorage.getAll();

    let stars=0;

    let badges=0;

    let trophies=0;

    let completed=0;

    students.forEach(student=>{

        stars+=student.stars;

        badges+=student.badges.length;

        trophies+=student.trophies.length;

        completed+=

        student.completedActivities;

    });

    return{

        totalStudents:

        students.length,

        totalStars:stars,

        totalBadges:badges,

        totalTrophies:trophies,

        completedActivities:

        completed

    };

};

/* ==========================================================
   TOP STUDENT
========================================================== */

ReportManager.topStudent=function(){

    const students=

    StudentStorage.getAll();

    if(students.length===0){

        return null;

    }

    return students.reduce(

        (

            best,

            current

        )=>

        current.stars>

        best.stars

        ?

        current

        :

        best

    );

};

/* ==========================================================
   BUILD REPORT
========================================================== */

ReportManager.build=function(){

    return{

        generatedAt:

        new Date()

        .toLocaleString(),

        statistics:

        this.statistics(),

        topStudent:

        this.topStudent(),

        students:

        this.generateStudentSummary()

    };

};

/* ==========================================================
   SAVE REPORT
========================================================== */

ReportManager.save=function(){

    const report=

    this.build();

    this.reports.push(

        report

    );

    return report;

};

/* ==========================================================
   EXPORT JSON REPORT
========================================================== */

ReportManager.exportJSON=function(){

    const report=

    this.save();

    const blob=

    new Blob(

        [

            JSON.stringify(

                report,

                null,

                2

            )

        ],

        {

            type:

            "application/json"

        }

    );

    const url=

    URL.createObjectURL(

        blob

    );

    const link=

    document.createElement(

        "a"

    );

    link.href=url;

    link.download=

    "student-report.json";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   EXPORT CSV REPORT
========================================================== */

ReportManager.exportCSV=function(){

    const students=

    this.generateStudentSummary();

    let csv=

    "Name,Age,Gender,Stars,Badges,Trophies,Completed Activities,Mouse,Paint,Keyboard,Listening\n";

    students.forEach(student=>{

        csv+=

        `${student.name},${student.age},${student.gender},${student.stars},${student.badges},${student.trophies},${student.completedActivities},${student.mouse},${student.paint},${student.keyboard},${student.listening}\n`;

    });

    const blob=

    new Blob(

        [csv],

        {

            type:

            "text/csv"

        }

    );

    const url=

    URL.createObjectURL(

        blob

    );

    const link=

    document.createElement(

        "a"

    );

    link.href=url;

    link.download=

    "student-report.csv";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   PRINT REPORT
========================================================== */

ReportManager.print=function(){

    window.print();

};

/* ==========================================================
   DAILY SUMMARY
========================================================== */

ReportManager.dailySummary=function(){

    return{

        date:

        new Date()

        .toLocaleDateString(),

        report:

        this.statistics()

    };

};

/* ==========================================================
   WEEKLY SUMMARY
========================================================== */

ReportManager.weeklySummary=function(){

    return{

        week:

        new Date()

        .toLocaleDateString(),

        report:

        this.statistics()

    };

};

/* ==========================================================
   RESET REPORTS
========================================================== */

ReportManager.reset=function(){

    this.reports=[];

};

/* ==========================================================
   EVENTS
========================================================== */

ReportManager.bindEvents=function(){

    document

    .getElementById(

        "exportReport"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.exportJSON();

        }

    );

    document

    .getElementById(

        "printReport"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.print();

        }

    );

    document

    .getElementById(

        "resetProgress"

    )

    ?.addEventListener(

        "click",

        ()=>{

            if(

                confirm(

                    "Reset all student progress?"

                )

            ){

                StudentStorage.reset();

                location.reload();

            }

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        ReportManager.init();

    }

);