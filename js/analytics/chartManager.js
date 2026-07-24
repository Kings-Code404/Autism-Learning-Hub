/* ==========================================================
   CHART MANAGER
   Autism Learning Hub
========================================================== */

const ChartManager={

    progressChart:null,

    starsChart:null,

    moduleChart:null,

    accuracyChart:null

};

/* ==========================================================
   INITIALIZE
========================================================== */

ChartManager.init=function(){

    this.createProgressChart();

    this.createStarsChart();

    this.createModuleChart();

    this.createAccuracyChart();

};

/* ==========================================================
   GET STUDENTS
========================================================== */

ChartManager.getStudents=function(){

    return StudentStorage.getAll();

};

/* ==========================================================
   PROGRESS CHART
========================================================== */

ChartManager.createProgressChart=function(){

    const canvas=

    document.getElementById(

        "progressChart"

    );

    if(!canvas){

        return;

    }

    const students=

    this.getStudents();

    const labels=

    students.map(

        student=>student.name

    );

    const data=

    students.map(student=>

        Math.round(

            (

                student.progress.mouse+

                student.progress.paint+

                student.progress.keyboard+

                student.progress.listening

            )/4

        )

    );

    this.progressChart=

    new Chart(

        canvas,

        {

            type:"bar",

            data:{

                labels:labels,

                datasets:[{

                    label:

                    "Progress %",

                    data:data,

                    backgroundColor:

                    "#2563EB",

                    borderRadius:8

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                plugins:{

                    legend:{

                        display:false

                    }

                },

                scales:{

                    y:{

                        beginAtZero:true,

                        max:100

                    }

                }

            }

        }

    );

};

/* ==========================================================
   STARS CHART
========================================================== */

ChartManager.createStarsChart=function(){

    const canvas=

    document.getElementById(

        "starsChart"

    );

    if(!canvas){

        return;

    }

    const students=

    this.getStudents();

    this.starsChart=

    new Chart(

        canvas,

        {

            type:"doughnut",

            data:{

                labels:

                students.map(

                    student=>student.name

                ),

                datasets:[{

                    data:

                    students.map(

                        student=>student.stars

                    ),

                    backgroundColor:[

                        "#2563EB",

                        "#10B981",

                        "#F59E0B",

                        "#EF4444",

                        "#8B5CF6",

                        "#06B6D4",

                        "#EC4899",

                        "#84CC16"

                    ]

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false

            }

        }

    );

};

/* ==========================================================
   MODULE PERFORMANCE
========================================================== */

ChartManager.createModuleChart=function(){

    const canvas=

    document.getElementById(

        "moduleChart"

    );

    if(!canvas){

        return;

    }

    const students=

    this.getStudents();

    let mouse=0;

    let paint=0;

    let keyboard=0;

    let listening=0;

    students.forEach(student=>{

        mouse+=student.progress.mouse;

        paint+=student.progress.paint;

        keyboard+=student.progress.keyboard;

        listening+=student.progress.listening;

    });

    const total=

    students.length||1;

    this.moduleChart=

    new Chart(

        canvas,

        {

            type:"radar",

            data:{

                labels:[

                    "Mouse",

                    "Paint",

                    "Typing",

                    "Listening"

                ],

                datasets:[{

                    label:

                    "Average Progress",

                    data:[

                        mouse/total,

                        paint/total,

                        keyboard/total,

                        listening/total

                    ],

                    backgroundColor:

                    "rgba(37,99,235,.25)",

                    borderColor:

                    "#2563EB"

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                scales:{

                    r:{

                        min:0,

                        max:100

                    }

                }

            }

        }

    );

};

/* ==========================================================
   ACCURACY CHART
========================================================== */

ChartManager.createAccuracyChart=function(){

    const canvas=

    document.getElementById(

        "accuracyChart"

    );

    if(!canvas){

        return;

    }

    const students=

    this.getStudents();

    const labels=

    students.map(

        student=>student.name

    );

    const accuracy=

    students.map(student=>{

        const progress=

            student.progress.mouse+

            student.progress.paint+

            student.progress.keyboard+

            student.progress.listening;

        return Math.round(

            progress/4

        );

    });

    this.accuracyChart=

    new Chart(

        canvas,

        {

            type:"line",

            data:{

                labels:labels,

                datasets:[{

                    label:

                    "Accuracy",

                    data:accuracy,

                    borderColor:"#10B981",

                    backgroundColor:

                    "rgba(16,185,129,.20)",

                    fill:true,

                    tension:.4

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                scales:{

                    y:{

                        beginAtZero:true,

                        max:100

                    }

                }

            }

        }

    );

};

/* ==========================================================
   REFRESH CHARTS
========================================================== */

ChartManager.refresh=function(){

    this.destroy();

    this.init();

};

/* ==========================================================
   DESTROY CHARTS
========================================================== */

ChartManager.destroy=function(){

    if(this.progressChart){

        this.progressChart.destroy();

    }

    if(this.starsChart){

        this.starsChart.destroy();

    }

    if(this.moduleChart){

        this.moduleChart.destroy();

    }

    if(this.accuracyChart){

        this.accuracyChart.destroy();

    }

};

/* ==========================================================
   UPDATE CHARTS
========================================================== */

ChartManager.update=function(){

    this.refresh();

};

/* ==========================================================
   UPDATE OVERVIEW
========================================================== */

ChartManager.updateOverview=function(){

    const students=

    this.getStudents();

    const stats=

    StudentStorage.statistics();

    let progress=0;

    students.forEach(student=>{

        progress+=

            student.progress.mouse+

            student.progress.paint+

            student.progress.keyboard+

            student.progress.listening;

    });

    const average=

    students.length

    ?

    Math.round(

        progress/

        (students.length*4)

    )

    :

    0;

    document.getElementById(

        "analyticsStudents"

    ).textContent=

    stats.total;

    document.getElementById(

        "analyticsStars"

    ).textContent=

    stats.totalStars;

    document.getElementById(

        "analyticsRewards"

    ).textContent=

    stats.totalBadges+

    stats.totalTrophies;

    document.getElementById(

        "analyticsProgress"

    ).textContent=

    average+"%";

};

/* ==========================================================
   EVENTS
========================================================== */

ChartManager.bindEvents=function(){

    document

    .getElementById(

        "refreshAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.updateOverview();

            this.refresh();

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        ChartManager.init();

        ChartManager.updateOverview();

        ChartManager.bindEvents();

    }

);