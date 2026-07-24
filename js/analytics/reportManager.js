/* ==========================================================
   ANALYTICS REPORT MANAGER
   Autism Learning Hub
========================================================== */

const AnalyticsReport={

    reports:[]

};

/* ==========================================================
   INITIALIZE
========================================================== */

AnalyticsReport.init=function(){

    this.loadHistory();

    this.bindEvents();

};

/* ==========================================================
   LOAD HISTORY
========================================================== */

AnalyticsReport.loadHistory=function(){

    const data=

    localStorage.getItem(

        "analyticsReports"

    );

    this.reports=

    data

    ?

    JSON.parse(data)

    :

    [];

};

/* ==========================================================
   SAVE HISTORY
========================================================== */

AnalyticsReport.saveHistory=function(){

    localStorage.setItem(

        "analyticsReports",

        JSON.stringify(

            this.reports

        )

    );

};

/* ==========================================================
   STATISTICS
========================================================== */

AnalyticsReport.statistics=function(){

    const students=

    StudentStorage.getAll();

    let stars=0;

    let rewards=0;

    let progress=0;

    students.forEach(student=>{

        stars+=

        student.stars;

        rewards+=

        student.badges.length+

        student.trophies.length;

        progress+=

        student.progress.mouse+

        student.progress.paint+

        student.progress.keyboard+

        student.progress.listening;

    });

    return{

        students:

        students.length,

        stars:stars,

        rewards:rewards,

        average:

        students.length

        ?

        Math.round(

            progress/

            (

                students.length*4

            )

        )

        :

        0

    };

};

/* ==========================================================
   DAILY REPORT
========================================================== */

AnalyticsReport.daily=function(){

    return{

        type:"Daily",

        date:

        new Date()

        .toLocaleDateString(),

        statistics:

        this.statistics()

    };

};

/* ==========================================================
   WEEKLY REPORT
========================================================== */

AnalyticsReport.weekly=function(){

    return{

        type:"Weekly",

        generated:

        new Date()

        .toLocaleDateString(),

        statistics:

        this.statistics()

    };

};

/* ==========================================================
   MONTHLY REPORT
========================================================== */

AnalyticsReport.monthly=function(){

    return{

        type:"Monthly",

        generated:

        new Date()

        .toLocaleDateString(),

        statistics:

        this.statistics()

    };

};

/* ==========================================================
   TOP PERFORMER
========================================================== */

AnalyticsReport.topPerformer=function(){

    const students=

    StudentStorage.getAll();

    if(

        students.length===0

    ){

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
   EXPORT JSON
========================================================== */

AnalyticsReport.exportJSON=function(){

    const report={

        generatedAt:

        new Date()

        .toLocaleString(),

        statistics:

        this.statistics(),

        topPerformer:

        this.topPerformer(),

        history:

        this.reports

    };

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

    "analytics-report.json";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   EXPORT CSV
========================================================== */

AnalyticsReport.exportCSV=function(){

    const stats=

    this.statistics();

    let csv=

`Type,Value
Students,${stats.students}
Stars,${stats.stars}
Rewards,${stats.rewards}
Average Progress,${stats.average}%`;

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

    "analytics-summary.csv";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   SAVE REPORT
========================================================== */

AnalyticsReport.save=function(type){

    let report;

    switch(type){

        case"Daily":

            report=

            this.daily();

            break;

        case"Weekly":

            report=

            this.weekly();

            break;

        case"Monthly":

            report=

            this.monthly();

            break;

        default:

            report=

            this.daily();

    }

    this.reports.push(

        report

    );

    this.saveHistory();

};

/* ==========================================================
   PRINT REPORT
========================================================== */

AnalyticsReport.print=function(){

    window.print();

};

/* ==========================================================
   RESET HISTORY
========================================================== */

AnalyticsReport.reset=function(){

    if(

        !confirm(

            "Delete all analytics reports?"

        )

    ){

        return;

    }

    this.reports=[];

    localStorage.removeItem(

        "analyticsReports"

    );

    alert(

        "Analytics history cleared."

    );

};

/* ==========================================================
   UPDATE DASHBOARD
========================================================== */

AnalyticsReport.updateDashboard=function(){

    const stats=

    this.statistics();

    document.getElementById(

        "todayProgress"

    ).textContent=

    stats.average+"%";

    document.getElementById(

        "weeklyProgress"

    ).textContent=

    stats.average+"%";

    document.getElementById(

        "monthlyProgress"

    ).textContent=

    stats.average+"%";

    document.getElementById(

        "overallAccuracy"

    ).textContent=

    stats.average+"%";

};

/* ==========================================================
   EVENTS
========================================================== */

AnalyticsReport.bindEvents=function(){

    document

    .getElementById(

        "exportAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.exportJSON();

        }

    );

    document

    .getElementById(

        "printAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.print();

        }

    );

    document

    .getElementById(

        "resetAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.reset();

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        AnalyticsReport.init();

        AnalyticsReport.updateDashboard();

    }

);