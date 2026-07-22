/* ==========================================================
   DAILY REWARD MANAGER
   Autism Learning Hub
========================================================== */

const DailyReward={

    rewards:[

        {
            type:"stars",
            value:20,
            title:"20 Bonus Stars ⭐"
        },

        {
            type:"stars",
            value:50,
            title:"50 Bonus Stars ⭐"
        },

        {
            type:"badge",
            value:"Lucky Learner",
            title:"Lucky Learner Badge 🏅"
        },

        {
            type:"trophy",
            value:"Bronze Trophy",
            title:"Bronze Trophy 🏆"
        },

        {
            type:"theme",
            value:"Rainbow Theme",
            title:"Rainbow Theme 🌈"
        }

    ],

    today:null

};

/* ==========================================================
   INITIALIZE
========================================================== */

DailyReward.init=function(){

    this.today=

    RewardStorage.getDailyReward();

    this.generate();

    this.updateUI();

};

/* ==========================================================
   TODAY
========================================================== */

DailyReward.todayDate=function(){

    return new Date()

    .toISOString()

    .split("T")[0];

};

/* ==========================================================
   GENERATE
========================================================== */

DailyReward.generate=function(){

    const saved=

    RewardStorage.getDailyReward();

    if(

        saved &&

        saved.date===this.todayDate()

    ){

        this.today=saved;

        return;

    }

    const reward=

    this.rewards[

        Math.floor(

            Math.random()

            *

            this.rewards.length

        )

    ];

    this.today={

        reward:reward,

        date:this.todayDate(),

        claimed:false

    };

    RewardStorage.setDailyReward(

        this.today

    );

};

/* ==========================================================
   GET REWARD
========================================================== */

DailyReward.getReward=function(){

    return this.today.reward;

};

/* ==========================================================
   CLAIM STATUS
========================================================== */

DailyReward.isClaimed=function(){

    return this.today.claimed;

};

/* ==========================================================
   CLAIM DAILY REWARD
========================================================== */

DailyReward.claim=function(){

    if(this.today.claimed){

        alert(

            "You have already claimed today's reward."

        );

        return;

    }

    const reward=this.today.reward;

    switch(reward.type){

        case "stars":

            StarManager.addStars(

                reward.value,

                "Daily Reward"

            );

            break;

        case "badge":

            BadgeManager.unlock(

                reward.value

            );

            break;

        case "trophy":

            TrophyManager.unlock(

                reward.value

            );

            break;

        case "theme":

            RewardStorage.update(data=>{

                if(

                    !data.unlockedThemes.includes(

                        reward.value

                    )

                ){

                    data.unlockedThemes.push(

                        reward.value

                    );

                }

            });

            break;

    }

    this.today.claimed=true;

    RewardStorage.setDailyReward(

        this.today

    );

    RewardStorage.updateStreak();

    this.showCelebration();

    this.updateUI();

};

/* ==========================================================
   UPDATE USER INTERFACE
========================================================== */

DailyReward.updateUI=function(){

    const title=

    document.getElementById(

        "dailyRewardTitle"

    );

    const text=

    document.getElementById(

        "dailyRewardText"

    );

    const button=

    document.getElementById(

        "claimRewardBtn"

    );

    if(title){

        title.textContent=

        this.today.reward.title;

    }

    if(text){

        text.textContent=

        this.today.claimed

        ?

        "Come back tomorrow for a new reward."

        :

        "Claim today's reward now!";

    }

    if(button){

        button.disabled=

        this.today.claimed;

        button.textContent=

        this.today.claimed

        ?

        "Claimed ✓"

        :

        "Claim Reward";

    }

};

/* ==========================================================
   CELEBRATION
========================================================== */

DailyReward.showCelebration=function(){

    const modal=

    document.getElementById(

        "celebrationModal"

    );

    if(!modal){

        return;

    }

    document.getElementById(

        "celebrationTitle"

    ).textContent=

    "🎁 Daily Reward";

    document.getElementById(

        "celebrationMessage"

    ).textContent=

    this.today.reward.title;

    modal.classList.add(

        "active"

    );

    if(

        typeof Confetti!=="undefined"

    ){

        Confetti.start();

    }

    setTimeout(()=>{

        modal.classList.remove(

            "active"

        );

    },3000);

};

/* ==========================================================
   EVENTS
========================================================== */

DailyReward.bindEvents=function(){

    const button=

    document.getElementById(

        "claimRewardBtn"

    );

    if(button){

        button.addEventListener(

            "click",

            ()=>{

                this.claim();

            }

        );

    }

};

/* ==========================================================
   REFRESH
========================================================== */

DailyReward.refresh=function(){

    this.generate();

    this.updateUI();

};

/* ==========================================================
   RESET
========================================================== */

DailyReward.reset=function(){

    this.today=null;

    RewardStorage.update(data=>{

        data.dailyReward=null;

    });

    this.generate();

    this.updateUI();

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        DailyReward.init();

        DailyReward.bindEvents();

    }

);