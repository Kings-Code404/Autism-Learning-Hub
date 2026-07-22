/* ==========================================================
   BADGE MANAGER
   Autism Learning Hub
========================================================== */

const BadgeManager={

    badges:[

        {
            id:"first_star",
            name:"First Star",
            description:"Earn your first star.",
            icon:"⭐",
            requirement:1
        },

        {
            id:"mouse_master",
            name:"Mouse Master",
            description:"Complete all mouse activities.",
            icon:"🖱️",
            requirement:10
        },

        {
            id:"paint_artist",
            name:"Paint Artist",
            description:"Complete all paint activities.",
            icon:"🎨",
            requirement:20
        },

        {
            id:"keyboard_hero",
            name:"Keyboard Hero",
            description:"Complete all keyboard lessons.",
            icon:"⌨️",
            requirement:30
        },

        {
            id:"good_listener",
            name:"Good Listener",
            description:"Complete listening activities.",
            icon:"🎧",
            requirement:40
        },

        {
            id:"super_student",
            name:"Super Student",
            description:"Earn 100 stars.",
            icon:"🏅",
            requirement:100
        }

    ],

    unlocked:[]

};

/* ==========================================================
   INITIALIZE
========================================================== */

BadgeManager.init=function(){

    this.unlocked=

    RewardStorage.getBadges();

    this.render();

};

/* ==========================================================
   UNLOCK BADGE
========================================================== */

BadgeManager.unlock=function(name){

    if(

        this.unlocked.includes(name)

    ){

        return;

    }

    this.unlocked.push(name);

    RewardStorage.addBadge(name);

    RewardStorage.addHistory(

        name,

        "Badge",

        1

    );

    this.showPopup(name);

    this.render();

};

/* ==========================================================
   HAS BADGE
========================================================== */

BadgeManager.has=function(name){

    return this.unlocked.includes(name);

};

/* ==========================================================
   GET BADGES
========================================================== */

BadgeManager.getAll=function(){

    return this.badges;

};

/* ==========================================================
   REMOVE BADGE
========================================================== */

BadgeManager.remove=function(name){

    this.unlocked=

    this.unlocked.filter(

        badge=>badge!==name

    );

    RewardStorage.update(data=>{

        data.badges=

        this.unlocked;

    });

    this.render();

};

/* ==========================================================
   RENDER BADGES
========================================================== */

BadgeManager.render=function(){

    const grid=document.getElementById(

        "badgeGrid"

    );

    if(!grid){

        return;

    }

    grid.innerHTML="";

    this.badges.forEach(badge=>{

        const unlocked=

        this.has(badge.name);

        const card=

        document.createElement(

            "div"

        );

        card.className=

        unlocked

        ? "badge-card"

        : "badge-card locked";

        card.innerHTML=`

            <div class="badge-icon">

                ${badge.icon}

            </div>

            <h3>

                ${badge.name}

            </h3>

            <p>

                ${badge.description}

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
   BADGE POPUP
========================================================== */

BadgeManager.showPopup=function(

    badgeName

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

    "🏅 Badge Unlocked!";

    document.getElementById(

        "celebrationMessage"

    ).textContent=

    badgeName;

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
   CHECK BADGES
========================================================== */

BadgeManager.check=function(){

    const stars=

    RewardStorage.getStars();

    this.badges.forEach(badge=>{

        if(

            stars>=badge.requirement

        ){

            this.unlock(

                badge.name

            );

        }

    });

};

/* ==========================================================
   PROGRESS
========================================================== */

BadgeManager.progress=function(){

    return{

        unlocked:

        this.unlocked.length,

        total:

        this.badges.length,

        percentage:

        Math.round(

            this.unlocked.length

            /

            this.badges.length

            *100

        )

    };

};

/* ==========================================================
   RESET
========================================================== */

BadgeManager.reset=function(){

    this.unlocked=[];

    RewardStorage.update(data=>{

        data.badges=[];

    });

    this.render();

};

/* ==========================================================
   SEARCH
========================================================== */

BadgeManager.find=function(

    id

){

    return this.badges.find(

        badge=>

        badge.id===id

    );

};

/* ==========================================================
   COUNT
========================================================== */

BadgeManager.count=function(){

    return this.unlocked.length;

};

/* ==========================================================
   UPDATE UI
========================================================== */

BadgeManager.updateUI=function(){

    const counter=

    document.getElementById(

        "badgeCount"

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

        BadgeManager.init();

        BadgeManager.updateUI();

    }

);