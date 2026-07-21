"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Reward Manager
========================================================== */

const RewardManager = {

    stars:0,

    xp:0,

    level:1,

    streak:0,

    badges:[],

    achievements:[],

    sessionStars:0,

    sessionXP:0

};

function initializeRewards(){

    loadRewards();

    updateRewardUI();

}

function rewardStudent(stars,message){

    RewardManager.stars += stars;

    RewardManager.sessionStars += stars;

    const xp = stars * 10;

    RewardManager.xp += xp;

    RewardManager.sessionXP += xp;

    updateLevel();

    checkBadges();

    saveRewards();

    updateRewardUI();

    celebrateReward(message,stars);

}

function updateLevel(){

    const levels = MOUSE_CONFIG.levels;

    let level = 1;

    for(let i=0;i<levels.length;i++){

        if(RewardManager.xp >= levels[i]){

            level = i + 1;

        }

    }

    if(level > RewardManager.level){

        RewardManager.level = level;

        unlockAchievement(

            "🎉 Level " + level

        );

    }

}

function checkBadges(){

    MOUSE_CONFIG.badges.forEach(badge=>{

        const earned =

        RewardManager.badges.find(

            b=>b.id===badge.id

        );

        if(

            !earned &&

            RewardManager.stars >= badge.stars

        ){

            RewardManager.badges.push(badge);

            unlockAchievement(

                "🏅 " + badge.name

            );

        }

    });

}

function unlockAchievement(title){

    RewardManager.achievements.push({

        title,

        date:new Date()

    });

    openModal(

        "Achievement",

        title

    );

    playSound("star");

}

function celebrateReward(message,stars){

    celebrate();

    animateStars();

    showToast(

        `${message} +${stars} ⭐`

    );

}

function updateRewardUI(){

    document.getElementById(

        "studentStars"

    ).textContent =

        RewardManager.stars;

    document.getElementById(

        "studentLevel"

    ).textContent =

        RewardManager.level;

}

function updateStreak(){

    RewardManager.streak++;

    saveRewards();

}

function resetSessionRewards(){

    RewardManager.sessionStars = 0;

    RewardManager.sessionXP = 0;

}

function saveRewards(){

    localStorage.setItem(

        "mouseRewards",

        JSON.stringify(RewardManager)

    );

}

function loadRewards(){

    const data =

    JSON.parse(

        localStorage.getItem(

            "mouseRewards"

        )

    );

    if(data){

        Object.assign(

            RewardManager,

            data

        );

    }

}

function getRewardReport(){

    return{

        stars:

        RewardManager.stars,

        xp:

        RewardManager.xp,

        level:

        RewardManager.level,

        streak:

        RewardManager.streak,

        badges:

        RewardManager.badges.length,

        achievements:

        RewardManager.achievements.length

    };

}

function resetRewards(){

    RewardManager.stars = 0;

    RewardManager.xp = 0;

    RewardManager.level = 1;

    RewardManager.streak = 0;

    RewardManager.badges = [];

    RewardManager.achievements = [];

    saveRewards();

    updateRewardUI();

}

function getCurrentLevel(){

    return RewardManager.level;

}

function getStars(){

    return RewardManager.stars;

}

function getXP(){

    return RewardManager.xp;

}

function randomPraise(){

    const praise =

        MOUSE_CONFIG.praise;

    return praise[

        Math.floor(

            Math.random() *

            praise.length

        )

    ];

}