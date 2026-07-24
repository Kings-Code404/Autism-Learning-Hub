/* ==========================================================
   ANALYTICS CONTROLLER
   Autism Learning Hub
========================================================== */

const Analytics={

    initialized:false,

    autoRefresh:null

};/* ==========================================================
   INITIALIZE
========================================================== */

Analytics.init=function(){

    if(this.initialized){

        return;

    }

    this.initialized=true;

    ChartManager.init();

    TableManager.init();

    AnalyticsReport.init();

    this.loadDashboard();

    this.bindEvents();

    this.startAutoRefresh();

};/* ==========================================================
   LOAD DASHBOARD
========================================================== */

Analytics.loadDashboard=function(){

    ChartManager.updateOverview();

    TableManager.refresh();

    AnalyticsReport.updateDashboard();

};/* ==========================================================
   REFRESH
========================================================== */

Analytics.refresh=function(){

    ChartManager.refresh();

    ChartManager.updateOverview();

    TableManager.refresh();

    AnalyticsReport.updateDashboard();

};/* ==========================================================
   EXPORT
========================================================== */

Analytics.export=function(){

    AnalyticsReport.exportJSON();

};/* ==========================================================
   PRINT
========================================================== */

Analytics.print=function(){

    AnalyticsReport.print();

};/* ==========================================================
   RESET
========================================================== */

Analytics.reset=function(){

    AnalyticsReport.reset();

    this.refresh();

};/* ==========================================================
   LIVE STATS
========================================================== */

Analytics.updateStatistics=function(){

    const stats=

    AnalyticsReport.statistics();

    document.getElementById(

        "analyticsStudents"

    ).textContent=

    stats.students;

    document.getElementById(

        "analyticsStars"

    ).textContent=

    stats.stars;

    document.getElementById(

        "analyticsRewards"

    ).textContent=

    stats.rewards;

    document.getElementById(

        "analyticsProgress"

    ).textContent=

    stats.average+"%";

};/* ==========================================================
   AUTO REFRESH
========================================================== */

Analytics.startAutoRefresh=function(){

    this.autoRefresh=

    setInterval(

        ()=>{

            this.refresh();

        },

        30000

    );

};/* ==========================================================
   EVENT BINDING
========================================================== */

Analytics.bindEvents=function(){

    document

    .getElementById(

        "refreshAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.refresh();

            this.notify(

                "Analytics refreshed."

            );

        }

    );

    document

    .getElementById(

        "exportAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.export();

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

};/* ==========================================================
   NOTIFICATIONS
========================================================== */

Analytics.notify=function(

    message,

    type="success"

){

    console.log(

        `[${type.toUpperCase()}] ${message}`

    );

};/* ==========================================================
   STOP AUTO REFRESH
========================================================== */

Analytics.stopAutoRefresh=function(){

    if(

        this.autoRefresh

    ){

        clearInterval(

            this.autoRefresh

        );

    }

};/* ==========================================================
   DESTROY
========================================================== */

Analytics.destroy=function(){

    this.stopAutoRefresh();

    ChartManager.destroy();

    this.initialized=false;

};/* ==========================================================
   PAGE VISIBILITY
========================================================== */

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(

            document.hidden

        ){

            Analytics.stopAutoRefresh();

        }

        else{

            Analytics.startAutoRefresh();

            Analytics.refresh();

        }

    }

);/* ==========================================================
   WINDOW RESIZE
========================================================== */

window.addEventListener(

    "resize",

    ()=>{

        ChartManager.refresh();

    }

);/* ==========================================================
   CLEANUP
========================================================== */

window.addEventListener(

    "beforeunload",

    ()=>{

        Analytics.destroy();

    }

);/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Analytics.init();

    }

);