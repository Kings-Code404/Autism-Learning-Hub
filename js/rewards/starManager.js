/* ==========================================================
   STAR MANAGER
   Autism Learning Hub
========================================================== */

const StarManager={

    totalStars:0,

    todayStars:0,

    animationSpeed:20,

    maxStars:999999

};

StarManager.init=function(){

    const data=RewardStorage.get();

    this.totalStars=data.stars;

    this.todayStars=data.todayStars;

    this.updateUI();

};

StarManager.getStars=function(){

    return this.totalStars;

};

StarManager.getTodayStars=function(){

    return this.todayStars;

};

StarManager.setStars=function(value){

    this.totalStars=Math.min(

        value,

        this.maxStars

    );

    RewardStorage.update(data=>{

        data.stars=this.totalStars;

    });

    this.updateUI();

};

StarManager.addStars=function(

    amount,

    reason="Activity"

){

    if(amount<=0){

        return;

    }

    this.totalStars+=amount;

    this.todayStars+=amount;

    RewardStorage.update(data=>{

        data.stars=this.totalStars;

        data.todayStars=this.todayStars;

    });

    RewardStorage.addHistory(

        reason,

        "Stars",

        amount

    );

    this.animateIncrease(amount);

    this.updateUI();

};

StarManager.removeStars=function(

    amount

){

    this.totalStars=Math.max(

        0,

        this.totalStars-amount

    );

    RewardStorage.update(data=>{

        data.stars=this.totalStars;

    });

    this.updateUI();

};

StarManager.resetToday=function(){

    this.todayStars=0;

    RewardStorage.update(data=>{

        data.todayStars=0;

    });

    this.updateUI();

};

/* ==========================================================
   BONUS STAR REWARDS
========================================================== */

StarManager.perfectBonus=function(){

    this.addStars(

        10,

        "Perfect Score Bonus"

    );

};

StarManager.streakBonus=function(days){

    let bonus=0;

    if(days>=30){

        bonus=100;

    }

    else if(days>=14){

        bonus=50;

    }

    else if(days>=7){

        bonus=25;

    }

    else if(days>=3){

        bonus=10;

    }

    if(bonus>0){

        this.addStars(

            bonus,

            "Streak Bonus"

        );

    }

};

StarManager.dailyLoginBonus=function(){

    this.addStars(

        5,

        "Daily Login"

    );

};

/* ==========================================================
   ACTIVITY REWARDS
========================================================== */

StarManager.activityReward=function(

    activity,

    score

){

    let stars=0;

    if(score>=95){

        stars=10;

    }

    else if(score>=80){

        stars=8;

    }

    else if(score>=60){

        stars=5;

    }

    else{

        stars=2;

    }

    this.addStars(

        stars,

        activity

    );

};

/* ==========================================================
   MILESTONE REWARDS
========================================================== */

StarManager.checkMilestones=function(){

    const stars=this.totalStars;

    if(stars>=100){

        BadgeManager.unlock(

            "100 Stars"

        );

    }

    if(stars>=250){

        BadgeManager.unlock(

            "250 Stars"

        );

    }

    if(stars>=500){

        TrophyManager.unlock(

            "Bronze Trophy"

        );

    }

    if(stars>=1000){

        TrophyManager.unlock(

            "Silver Trophy"

        );

    }

    if(stars>=2000){

        TrophyManager.unlock(

            "Gold Trophy"

        );

    }

};

/* ==========================================================
   COUNTER ANIMATION
========================================================== */

StarManager.animateIncrease=function(

    amount

){

    const counter=

    document.getElementById(

        "totalStars"

    );

    if(!counter){

        return;

    }

    counter.classList.add(

        "star-pop"

    );

    setTimeout(()=>{

        counter.classList.remove(

            "star-pop"

        );

    },500);

    this.showFloatingStars(

        amount

    );

};

/* ==========================================================
   FLOATING STARS
========================================================== */

StarManager.showFloatingStars=function(

    amount

){

    const body=document.body;

    for(

        let i=0;

        i<Math.min(amount,15);

        i++

    ){

        const star=

        document.createElement(

            "div"

        );

        star.className=

        "floating-star";

        star.innerHTML="⭐";

        star.style.left=

        Math.random()*90+"vw";

        star.style.top="85vh";

        body.appendChild(

            star

        );

        setTimeout(()=>{

            star.remove();

        },1800);

    }

};

/* ==========================================================
   UPDATE UI
========================================================== */

StarManager.updateUI=function(){

    const total=

    document.getElementById(

        "totalStars"

    );

    if(total){

        total.textContent=

        this.totalStars;

    }

    const today=

    document.getElementById(

        "todayStars"

    );

    if(today){

        today.textContent=

        this.todayStars;

    }

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        StarManager.init();

    }

);