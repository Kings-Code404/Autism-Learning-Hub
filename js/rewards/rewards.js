/* ==========================================================
   REWARDS CONTROLLER
   Autism Learning Hub
========================================================== */

const Rewards={

    initialized:false

};

/* ==========================================================
   INITIALIZE
========================================================== */

Rewards.init=function(){

    if(this.initialized){

        return;

    }

    this.initialized=true;

    RewardStorage.init();

    StarManager.init();

    BadgeManager.init();

    TrophyManager.init();

    DailyReward.init();

    this.loadStatistics();

    this.loadHistory();

    this.bindEvents();

    this.updateSummary();

};

/* ==========================================================
   LOAD STATISTICS
========================================================== */

Rewards.loadStatistics=function(){

    const data=

    RewardStorage.get();

    document.getElementById(

        "totalStars"

    ).textContent=data.stars;

    document.getElementById(

        "badgeCount"

    ).textContent=

    data.badges.length;

    document.getElementById(

        "trophyCount"

    ).textContent=

    data.trophies.length;

    document.getElementById(

        "currentStreak"

    ).textContent=

    data.streak+" Days";

};  

/* ==========================================================
   UPDATE SUMMARY
========================================================== */

Rewards.updateSummary=function(){

    const data=

    RewardStorage.get();

    document.getElementById(

        "activitiesCompleted"

    ).textContent=

    data.completedActivities;

    document.getElementById(

        "totalRewards"

    ).textContent=

        data.badges.length+

        data.trophies.length;

    document.getElementById(

        "completionPercent"

    ).textContent=

    Math.min(

        100,

        Math.round(

            data.completedActivities

            /80*100

        )

    )+"%";

    let level="Beginner";

    if(data.stars>=200){

        level="Intermediate";

    }

    if(data.stars>=500){

        level="Advanced";

    }

    if(data.stars>=1000){

        level="Expert";

    }

    document.getElementById(

        "achievementLevel"

    ).textContent=level;

};

/* ==========================================================
   LOAD PROGRESS
========================================================== */

Rewards.loadProgress=function(){

    const stats=

    RewardStorage.getStatistics();

    [

        "mouse",

        "paint",

        "keyboard",

        "listening"

    ].forEach(module=>{

        const value=

        stats[module];

        const bar=

        document.getElementById(

            module+"Progress"

        );

        const text=

        document.getElementById(

            module+"ProgressText"

        );

        if(bar){

            bar.style.width=

            value+"%";

        }

        if(text){

            text.textContent=

            value+"%";

        }

    });

};

/* ==========================================================
   LOAD HISTORY
========================================================== */

Rewards.loadHistory=function(){

    const history=

    RewardStorage.getHistory();

    const container=

    document.getElementById(

        "rewardHistory"

    );

    if(!container){

        return;

    }

    container.innerHTML="";

    history.forEach(item=>{

        const div=

        document.createElement(

            "div"

        );

        div.className=

        "history-item";

        div.innerHTML=`

            <div class="history-left">

                <div class="history-icon">

                    🎁

                </div>

                <div>

                    <div class="history-title">

                        ${item.title}

                    </div>

                    <div class="history-date">

                        ${item.date}

                    </div>

                </div>

            </div>

            <div class="history-points">

                +${item.value}

            </div>

        `;

        container.appendChild(

            div

        );

    });

};

/* ==========================================================
   REFRESH DATA
========================================================== */

Rewards.refresh=function(){

    StarManager.updateUI();

    BadgeManager.render();

    BadgeManager.updateUI();

    TrophyManager.render();

    TrophyManager.updateUI();

    DailyReward.updateUI();

    this.loadStatistics();

    this.loadProgress();

    this.loadHistory();

    this.updateSummary();

};

/* ==========================================================
   PRINT REPORT
========================================================== */

Rewards.printReport=function(){

    window.print();

};

/* ==========================================================
   EXPORT REWARDS
========================================================== */

Rewards.export=function(){

    const data=

    RewardStorage.export();

    const blob=

    new Blob(

        [data],

        {

            type:

            "application/json"

        }

    );

    const url=

    URL.createObjectURL(blob);

    const link=

    document.createElement(

        "a"

    );

    link.href=url;

    link.download=

    "student_rewards.json";

    link.click();

    URL.revokeObjectURL(url);

};

/* ==========================================================
   RESET REWARDS
========================================================== */

Rewards.reset=function(){

    const confirmReset=

    confirm(

        "Are you sure you want to reset all rewards?"

    );

    if(!confirmReset){

        return;

    }

    RewardStorage.reset();

    location.reload();

};

/* ==========================================================
   CELEBRATE
========================================================== */

Rewards.celebrate=function(){

    if(

        typeof Confetti!=="undefined"

    ){

        Confetti.celebrate();

    }

};

/* ==========================================================
   EVENTS
========================================================== */

Rewards.bindEvents=function(){

    const refresh=

    document.getElementById(

        "refreshRewards"

    );

    if(refresh){

        refresh.addEventListener(

            "click",

            ()=>this.refresh()

        );

    }

    const print=

    document.getElementById(

        "printRewards"

    );

    if(print){

        print.addEventListener(

            "click",

            ()=>this.printReport()

        );

    }

    const exportBtn=

    document.getElementById(

        "exportRewards"

    );

    if(exportBtn){

        exportBtn.addEventListener(

            "click",

            ()=>this.export()

        );

    }

    const reset=

    document.getElementById(

        "resetRewards"

    );

    if(reset){

        reset.addEventListener(

            "click",

            ()=>this.reset()

        );

    }

    const close=

    document.getElementById(

        "closeCelebration"

    );

    if(close){

        close.addEventListener(

            "click",

            ()=>{

                document

                .getElementById(

                    "celebrationModal"

                )

                .classList

                .remove(

                    "active"

                );

            }

        );

    }

};

/* ==========================================================
   LIVE UPDATE
========================================================== */

Rewards.update=function(){

    this.loadStatistics();

    this.loadProgress();

    this.loadHistory();

    this.updateSummary();

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Rewards.init();

    }

);