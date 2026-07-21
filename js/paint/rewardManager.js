"use strict";

/* ==========================================================
   REWARD MANAGER
   Paint Studio
========================================================== */

const RewardManager = {

    stars: 0,

    xp: 0,

    level: 1,

    streak: 0,

    badges: [],

    achievements: []

};

function initializeRewards(){

    const student = PaintStudio.currentStudent;

    RewardManager.stars = student.stars || 0;

    RewardManager.level = student.level || 1;

    RewardManager.xp = student.xp || 0;

    RewardManager.badges = student.badges || [];

    RewardManager.streak = student.streak || 0;

    updateRewardUI();

}

function rewardStudent(stars,message){

    RewardManager.stars += stars;

    RewardManager.xp += stars * 10;

    RewardManager.streak++;

    checkLevel();

    checkBadges();

    showRewardPopup(message,stars);

    saveRewards();

    updateRewardUI();

}

function updateRewardUI(){

    document.getElementById("studentStars").textContent =
        RewardManager.stars;

    document.getElementById("studentLevel").textContent =
        RewardManager.level;

}

function checkLevel(){

    const requiredXP =

        RewardManager.level * 100;

    if(

        RewardManager.xp >= requiredXP

    ){

        RewardManager.level++;

        showRewardPopup(

            "🎉 Level Up!",

            0

        );

    }

}

function checkBadges(){

    unlockBadge(

        10,

        "🌟 Beginner Artist"

    );

    unlockBadge(

        30,

        "🎨 Color Master"

    );

    unlockBadge(

        60,

        "🖌 Shape Explorer"

    );

    unlockBadge(

        100,

        "🏆 Paint Champion"

    );

}

function unlockBadge(limit,name){

    if(

        RewardManager.stars >= limit &&

        !RewardManager.badges.includes(name)

    ){

        RewardManager.badges.push(name);

        showRewardPopup(

            "New Badge Unlocked",

            name

        );

    }

}

function showRewardPopup(message,reward){

    const modal =

        document.getElementById(

            "rewardModal"

        );

    const text =

        document.getElementById(

            "rewardText"

        );

    text.innerHTML =

    `

    <h2>${message}</h2>

    <h3>${reward}</h3>

    `;

    modal.style.display="flex";

}

document

.getElementById(

"continueBtn"

)

.addEventListener(

"click",

()=>{

document

.getElementById(

"rewardModal"

)

.style.display="none";

}
);

function updateDailyStreak(){

    const today =

    new Date()

    .toDateString();

    const last =

    localStorage.getItem(

        "lastVisit"

    );

    if(last!==today){

        RewardManager.streak++;

        localStorage.setItem(

            "lastVisit",

            today

        );

    }

}

const praise=[

"🌟 Excellent!",

"🎉 Great Job!",

"👏 Fantastic!",

"😊 Amazing!",

"💙 Keep Going!",

"✨ Wonderful!",

"🥳 Brilliant!",

"🌈 Super Work!"

];

function randomPraise(){

    return praise[

        Math.floor(

            Math.random()

            *

            praise.length

        )

    ];

}

function addAchievement(name){

    if(

        RewardManager.achievements

        .includes(name)

    ) return;

    RewardManager.achievements

    .push(name);

}

function saveRewards(){

    PaintStudio.currentStudent.stars =

        RewardManager.stars;

    PaintStudio.currentStudent.level =

        RewardManager.level;

    PaintStudio.currentStudent.xp =

        RewardManager.xp;

    PaintStudio.currentStudent.badges =

        RewardManager.badges;

    PaintStudio.currentStudent.streak =

        RewardManager.streak;

    localStorage.setItem(

        "currentStudent",

        JSON.stringify(

            PaintStudio.currentStudent

        )

    );

}