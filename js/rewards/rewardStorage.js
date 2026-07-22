/* ==========================================================
   REWARD STORAGE
   Autism Learning Hub
========================================================== */

const RewardStorage={

    storageKey:"autismLearningRewards",

    defaultData:{

        stars:0,

        todayStars:0,

        badges:[],

        trophies:[],

        unlockedThemes:[],

        streak:0,

        longestStreak:0,

        completedActivities:0,

        dailyReward:null,

        rewardHistory:[],

        achievements:{},

        statistics:{

            mouse:0,

            paint:0,

            keyboard:0,

            listening:0

        }

    }

};

RewardStorage.load=function(){

    const data=

    localStorage.getItem(

        this.storageKey

    );

    if(!data){

        this.save(

            this.defaultData

        );

        return structuredClone(

            this.defaultData

        );

    }

    try{

        return JSON.parse(data);

    }

    catch(error){

        console.error(

            "Reward data corrupted.",

            error

        );

        this.save(

            this.defaultData

        );

        return structuredClone(

            this.defaultData

        );

    }

};

RewardStorage.save=function(data){

    localStorage.setItem(

        this.storageKey,

        JSON.stringify(data)

    );

};

RewardStorage.get=function(){

    return this.load();

};

RewardStorage.update=function(callback){

    const data=this.load();

    callback(data);

    this.save(data);

};

RewardStorage.reset=function(){

    localStorage.removeItem(

        this.storageKey

    );

    this.save(

        structuredClone(

            this.defaultData

        )

    );

};

RewardStorage.exists=function(){

    return localStorage.getItem(

        this.storageKey

    )!==null;

};

RewardStorage.today=function(){

    return new Date()

    .toISOString()

    .split("T")[0];

};

/* ==========================================================
   STAR HELPERS
========================================================== */

RewardStorage.addStars=function(amount){

    this.update(data=>{

        data.stars+=amount;

        data.todayStars+=amount;

    });

};

RewardStorage.removeStars=function(amount){

    this.update(data=>{

        data.stars=Math.max(

            0,

            data.stars-amount

        );

    });

};

RewardStorage.getStars=function(){

    return this.load().stars;

};

/* ==========================================================
   BADGE HELPERS
========================================================== */

RewardStorage.addBadge=function(badge){

    this.update(data=>{

        if(

            !data.badges.includes(badge)

        ){

            data.badges.push(badge);

        }

    });

};

RewardStorage.hasBadge=function(badge){

    return this.load()

    .badges

    .includes(badge);

};

RewardStorage.getBadges=function(){

    return this.load().badges;

};

/* ==========================================================
   TROPHY HELPERS
========================================================== */

RewardStorage.addTrophy=function(trophy){

    this.update(data=>{

        if(

            !data.trophies.includes(

                trophy

            )

        ){

            data.trophies.push(

                trophy

            );

        }

    });

};

RewardStorage.hasTrophy=function(trophy){

    return this.load()

    .trophies

    .includes(trophy);

};

RewardStorage.getTrophies=function(){

    return this.load().trophies;

};

/* ==========================================================
   STREAK HELPERS
========================================================== */

RewardStorage.updateStreak=function(){

    this.update(data=>{

        data.streak++;

        if(

            data.streak>

            data.longestStreak

        ){

            data.longestStreak=

            data.streak;

        }

    });

};

RewardStorage.resetStreak=function(){

    this.update(data=>{

        data.streak=0;

    });

};

RewardStorage.getStreak=function(){

    return this.load().streak;

};

/* ==========================================================
   HISTORY
========================================================== */

RewardStorage.addHistory=function(

    title,

    type,

    value

){

    this.update(data=>{

        data.rewardHistory.unshift({

            title:title,

            type:type,

            value:value,

            date:new Date()

            .toLocaleString()

        });

        if(

            data.rewardHistory.length>100

        ){

            data.rewardHistory.pop();

        }

    });

};

RewardStorage.getHistory=function(){

    return this.load()

    .rewardHistory;

};

/* ==========================================================
   STATISTICS
========================================================== */

RewardStorage.updateStatistic=function(

    module,

    value

){

    this.update(data=>{

        if(

            data.statistics[module]

            !==undefined

        ){

            data.statistics[module]=

            value;

        }

    });

};

RewardStorage.getStatistics=function(){

    return this.load()

    .statistics;

};

/* ==========================================================
   ACTIVITIES
========================================================== */

RewardStorage.completeActivity=function(){

    this.update(data=>{

        data.completedActivities++;

    });

};

RewardStorage.getCompletedActivities=function(){

    return this.load()

    .completedActivities;

};

/* ==========================================================
   DAILY REWARD
========================================================== */

RewardStorage.setDailyReward=function(

    reward

){

    this.update(data=>{

        data.dailyReward={

            reward:reward,

            date:this.today()

        };

    });

};

RewardStorage.getDailyReward=function(){

    return this.load()

    .dailyReward;

};

RewardStorage.claimedToday=function(){

    const reward=

    this.getDailyReward();

    if(!reward){

        return false;

    }

    return reward.date===this.today();

};

/* ==========================================================
   ACHIEVEMENTS
========================================================== */

RewardStorage.setAchievement=function(

    key,

    value

){

    this.update(data=>{

        data.achievements[key]=

        value;

    });

};

RewardStorage.getAchievement=function(

    key

){

    return this.load()

    .achievements[key];

};

RewardStorage.getAchievements=function(){

    return this.load()

    .achievements;

};

/* ==========================================================
   EXPORT
========================================================== */

RewardStorage.export=function(){

    return JSON.stringify(

        this.load(),

        null,

        2

    );

};

/* ==========================================================
   IMPORT
========================================================== */

RewardStorage.import=function(

    json

){

    try{

        const data=

        JSON.parse(json);

        this.save(data);

        return true;

    }

    catch(error){

        console.error(

            error

        );

        return false;

    }

};

/* ==========================================================
   CLEAR HISTORY
========================================================== */

RewardStorage.clearHistory=function(){

    this.update(data=>{

        data.rewardHistory=[];

    });

};

/* ==========================================================
   INITIALIZE
========================================================== */

RewardStorage.init=function(){

    if(

        !this.exists()

    ){

        this.save(

            structuredClone(

                this.defaultData

            )

        );

    }

};

RewardStorage.init();