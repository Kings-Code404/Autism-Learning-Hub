/* ==========================================================
   TROPHY MANAGER
   Autism Learning Hub
========================================================== */

const TrophyManager={

    trophies:[

        {

            id:"bronze",

            name:"Bronze Trophy",

            icon:"🥉",

            description:"Earn 500 stars.",

            requirement:500

        },

        {

            id:"silver",

            name:"Silver Trophy",

            icon:"🥈",

            description:"Earn 1000 stars.",

            requirement:1000

        },

        {

            id:"gold",

            name:"Gold Trophy",

            icon:"🥇",

            description:"Earn 2000 stars.",

            requirement:2000

        },

        {

            id:"diamond",

            name:"Diamond Trophy",

            icon:"💎",

            description:"Earn 5000 stars.",

            requirement:5000

        },

        {

            id:"rainbow",

            name:"Rainbow Trophy",

            icon:"🌈",

            description:"Complete every learning module.",

            requirement:"all"

        },

        {

            id:"master",

            name:"Master Trophy",

            icon:"🏆",

            description:"Unlock every badge.",

            requirement:"master"

        }

    ],

    unlocked:[]

};

/* ==========================================================
   INITIALIZE
========================================================== */

TrophyManager.init=function(){

    this.unlocked=

    RewardStorage.getTrophies();

    this.render();

};

/* ==========================================================
   UNLOCK TROPHY
========================================================== */

TrophyManager.unlock=function(

    name

){

    if(

        this.unlocked.includes(name)

    ){

        return;

    }

    this.unlocked.push(name);

    RewardStorage.addTrophy(name);

    RewardStorage.addHistory(

        name,

        "Trophy",

        1

    );

    this.showPopup(name);

    this.render();

};

/* ==========================================================
   HAS TROPHY
========================================================== */

TrophyManager.has=function(

    name

){

    return this.unlocked.includes(

        name

    );

};

/* ==========================================================
   GET TROPHIES
========================================================== */

TrophyManager.getAll=function(){

    return this.trophies;

};

/* ==========================================================
   REMOVE TROPHY
========================================================== */

TrophyManager.remove=function(

    name

){

    this.unlocked=

    this.unlocked.filter(

        trophy=>trophy!==name

    );

    RewardStorage.update(data=>{

        data.trophies=

        this.unlocked;

    });

    this.render();

};

/* ==========================================================
   RENDER TROPHIES
========================================================== */

TrophyManager.render=function(){

    const grid=document.getElementById(

        "trophyGrid"

    );

    if(!grid){

        return;

    }

    grid.innerHTML="";

    this.trophies.forEach(trophy=>{

        const unlocked=

        this.has(trophy.name);

        const card=

        document.createElement(

            "div"

        );

        card.className=

        unlocked

        ? "trophy-card"

        : "trophy-card locked";

        card.innerHTML=`

            <div class="trophy-icon">

                ${trophy.icon}

            </div>

            <h3>

                ${trophy.name}

            </h3>

            <p>

                ${trophy.description}

            </p>

            <span>

                ${unlocked

                ? "Unlocked"

                : "Locked"}

            </span>

        `;

        grid.appendChild(card);

    });

};

/* ==========================================================
   TROPHY POPUP
========================================================== */

TrophyManager.showPopup=function(

    trophyName

){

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

    "🏆 Trophy Unlocked!";

    document.getElementById(

        "celebrationMessage"

    ).textContent=

    trophyName;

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

    },3500);

};

/* ==========================================================
   CHECK TROPHIES
========================================================== */

TrophyManager.check=function(){

    const stars=

    RewardStorage.getStars();

    this.trophies.forEach(trophy=>{

        if(

            typeof trophy.requirement==="number" &&

            stars>=trophy.requirement

        ){

            this.unlock(

                trophy.name

            );

        }

    });

};

/* ==========================================================
   PROGRESS
========================================================== */

TrophyManager.progress=function(){

    return{

        unlocked:

        this.unlocked.length,

        total:

        this.trophies.length,

        percentage:

        Math.round(

            (

                this.unlocked.length

                /

                this.trophies.length

            )*100

        )

    };

};

/* ==========================================================
   RESET
========================================================== */

TrophyManager.reset=function(){

    this.unlocked=[];

    RewardStorage.update(data=>{

        data.trophies=[];

    });

    this.render();

};

/* ==========================================================
   FIND TROPHY
========================================================== */

TrophyManager.find=function(id){

    return this.trophies.find(

        trophy=>trophy.id===id

    );

};

/* ==========================================================
   COUNT
========================================================== */

TrophyManager.count=function(){

    return this.unlocked.length;

};  

/* ==========================================================
   UPDATE UI
========================================================== */

TrophyManager.updateUI=function(){

    const counter=

    document.getElementById(

        "trophyCount"

    );

    if(counter){

        counter.textContent=

        this.count();

    }

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        TrophyManager.init();

        TrophyManager.updateUI();

    }

);