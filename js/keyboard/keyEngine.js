"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Keyboard Engine
   Part 1
========================================================== */

const KeyEngine = {

    active:false,

    currentKey:null,

    highlightedKey:null,

    lessonType:null,

    startTime:0,

    endTime:0,

    totalPressed:0,

    correctPressed:0,

    wrongPressed:0,

    reactionTimes:[],

    keyboard:null

};

KeyEngine.layout = [

[
"Esc","1","2","3","4","5","6","7","8","9","0","-","=","Backspace"
],

[
"Tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\\"
],

[
"Caps","A","S","D","F","G","H","J","K","L",";","'","Enter"
],

[
"Shift","Z","X","C","V","B","N","M",",",".","/","Shift"
],

[
"Ctrl","Win","Alt","Space","Alt","Menu","Ctrl"
],

[
"↑"
],

[
"←","↓","→"
]

];

KeyEngine.initialize=function(){

    this.active=false;

    this.currentKey=null;

    this.highlightedKey=null;

    this.totalPressed=0;

    this.correctPressed=0;

    this.wrongPressed=0;

    this.reactionTimes=[];

    this.renderKeyboard();

};

KeyEngine.renderKeyboard=function(){

    const container=

        document.getElementById(

            "keyboardContainer"

        );

    if(!container){

        return;

    }

    container.innerHTML="";

    this.layout.forEach(row=>{

        const rowDiv=

            document.createElement("div");

        rowDiv.className="keyboard-row";

        row.forEach(key=>{

            rowDiv.appendChild(

                this.createKey(key)

            );

        });

        container.appendChild(rowDiv);

    });

};

KeyEngine.createKey=function(key){

    const div=

        document.createElement("div");

    div.className="key";

    div.dataset.key=key;

    div.textContent=key;

    if(!isNaN(key)){

        div.classList.add("number");

    }

    if(

        [

        "Enter",

        "Backspace",

        "Shift",

        "Ctrl",

        "Alt",

        "Tab",

        "Caps",

        "Esc",

        "Space"

        ].includes(key)

    ){

        div.classList.add(

            "special"

        );

    }

    if(

        [

        "↑",

        "↓",

        "←",

        "→"

        ].includes(key)

    ){

        div.classList.add(

            "arrow"

        );

    }

    div.addEventListener(

        "click",

        ()=>{

            this.handleVirtualKey(

                key

            );

        }

    );

    return div;

};

KeyEngine.highlight=function(key){

    this.clearHighlight();

    const element=

        document.querySelector(

        `[data-key="${key}"]`

        );

    if(!element){

        return;

    }

    element.classList.add(

        "active"

    );

    this.highlightedKey=element;

    this.currentKey=key;

    this.startTime=Date.now();

};

KeyEngine.clearHighlight=function(){

    document

    .querySelectorAll(".key")

    .forEach(key=>{

        key.classList.remove(

            "active",

            "correct",

            "wrong"

        );

    });

};

KeyEngine.markCorrect=function(){

    if(!this.highlightedKey){

        return;

    }

    this.highlightedKey.classList.remove(

        "active"

    );

    this.highlightedKey.classList.add(

        "correct"

    );

};

KeyEngine.markWrong=function(){

    if(!this.highlightedKey){

        return;

    }

    this.highlightedKey.classList.add(

        "wrong"

    );

};

KeyEngine.handleVirtualKey=function(key){

    this.processKey(key);

};

KeyEngine.handleKey=function(key){

    if(key===" "){

        key="Space";

    }

    if(key==="CapsLock"){

        key="Caps";

    }

    if(key==="Escape"){

        key="Esc";

    }

    this.processKey(key);

};

KeyEngine.processKey = function(key){

    if(!this.active){

        return;

    }

    switch(this.lessonType){

    case "findKey":
        this.processFindKey(key);
        break;

    case "numbers":
        this.processNumber(key);
        break;

    case "special":
        this.processSpecialKey(key);
        break;

    default:
        this.defaultProcess(key);
}

};

KeyEngine.nextTarget=function(){

    setTimeout(()=>{

        this.clearHighlight();

    },400);

};

KeyEngine.recordReaction=function(){

    this.endTime=Date.now();

    const time=

        this.endTime-

        this.startTime;

    this.reactionTimes.push(

        time

    );

};

KeyEngine.getAverageReaction=function(){

    if(

        this.reactionTimes.length===0

    ){

        return 0;

    }

    const sum=

        this.reactionTimes.reduce(

            (a,b)=>a+b,

            0

        );

    return Math.round(

        sum/

        this.reactionTimes.length

    );

};

KeyEngine.getAccuracy=function(){

    if(

        this.totalPressed===0

    ){

        return 100;

    }

    return Math.round(

        (

            this.correctPressed/

            this.totalPressed

        )*100

    );

};


KeyEngine.getStatistics=function(){

    return{

        total:

        this.totalPressed,

        correct:

        this.correctPressed,

        wrong:

        this.wrongPressed,

        accuracy:

        this.getAccuracy(),

        reaction:

        this.getAverageReaction()

    };

};

KeyEngine.reset=function(){

    this.active=false;

    this.currentKey=null;

    this.highlightedKey=null;

    this.totalPressed=0;

    this.correctPressed=0;

    this.wrongPressed=0;

    this.reactionTimes=[];

    this.clearHighlight();

};

"use strict";

/* ==========================================================
   FIND THE KEY LESSON
   Level 2
========================================================== */

KeyEngine.findKeys = [

    ...KEYBOARD_CONFIG.alphabet,

    ...KEYBOARD_CONFIG.numbers

];

KeyEngine.findIndex = 0;

KeyEngine.currentTarget = null;

KeyEngine.completed = 0;

KeyEngine.totalTargets = 20;

KeyEngine.findKey = function(){

    this.active = true;

    this.lessonType = "findKey";

    this.completed = 0;

    this.findIndex = 0;

    this.showNextKey();

};

KeyEngine.showNextKey = function(){

    if(

        this.completed >=

        this.totalTargets

    ){

        this.finishFindLesson();

        return;

    }

    const random = Math.floor(

        Math.random() *

        this.findKeys.length

    );

    this.currentTarget =

        this.findKeys[random];

    this.highlight(

        this.currentTarget

    );

    this.updateInstruction();

};

KeyEngine.updateInstruction = function(){

    const box =

        document.getElementById(

            "hintBox"

        );

    if(box){

        box.innerHTML =

        `Press <strong>${this.currentTarget}</strong>`;

    }

    if(

        KEYBOARD_CONFIG.accessibility.voiceGuide

    ){

        speak(

            "Press " +

            this.currentTarget

        );

    }

};

KeyEngine.processFindKey = function(key){

    this.totalPressed++;

    if(

        key.toUpperCase() ===

        this.currentTarget.toUpperCase()

    ){

        this.correctPressed++;

        this.completed++;

        this.markCorrect();

        this.recordReaction();

        rewardStudent(

            KEYBOARD_CONFIG.rewards.correctKey,

            randomPraise()

        );

        playSound("correct");

        showToast(

            "Excellent!"

        );

        updateLessonProgress(

            Math.round(

                (

                    this.completed /

                    this.totalTargets

                ) * 100

            )

        );

        setTimeout(()=>{

            this.showNextKey();

        },600);

    }

    else{

        this.wrongPressed++;

        this.markWrong();

        playSound("wrong");

        showToast(

            "Try Again",

            "warning"

        );

    }

};

KeyEngine.finishFindLesson = function(){

    this.active = false;

    this.clearHighlight();

    LessonManager.complete();

    showToast(

        "Find Key Lesson Complete!"

    );

};

KeyEngine.defaultProcess = function(key){

    this.totalPressed++;

    if(

        key.toUpperCase()===

        this.currentKey.toUpperCase()

    ){

        this.correctPressed++;

        this.markCorrect();

        this.recordReaction();

        rewardStudent(

            1,

            randomPraise()

        );

        playSound("correct");

        showToast("Correct!");

        this.nextTarget();

    }

    else{

        this.wrongPressed++;

        this.markWrong();

        playSound("wrong");

        showToast(

            "Try Again",

            "warning"

        );

    }

};

function speak(text){

    if(

        !KEYBOARD_CONFIG.accessibility.voiceGuide

    ){

        return;

    }

    window.speechSynthesis.cancel();

    const speech =

        new SpeechSynthesisUtterance(text);

    speech.rate = 0.8;

    speech.pitch = 1;

    speech.volume = 1;

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);

}

KeyEngine.getFindKeyReport = function(){

    return{

        completed:this.completed,

        total:this.totalTargets,

        accuracy:this.getAccuracy(),

        reaction:this.getAverageReaction(),

        correct:this.correctPressed,

        wrong:this.wrongPressed

    };

};

/* ==========================================================
   LEVEL 3 : NUMBER KEYS
========================================================== */

KeyEngine.numberList = [...KEYBOARD_CONFIG.numbers];

KeyEngine.numberTarget = null;

KeyEngine.numberCompleted = 0;

KeyEngine.numberTotal = 20;

KeyEngine.numberCorrect = 0;

KeyEngine.numberWrong = 0;

KeyEngine.numberLesson = function(){

    this.active = true;

    this.lessonType = "numbers";

    this.numberCompleted = 0;

    this.numberCorrect = 0;

    this.numberWrong = 0;

    this.showNumber();

};

KeyEngine.showNumber = function(){

    if(

        this.numberCompleted >=

        this.numberTotal

    ){

        this.finishNumberLesson();

        return;

    }

    const index = Math.floor(

        Math.random() *

        this.numberList.length

    );

    this.numberTarget =

        this.numberList[index];

    this.highlight(

        this.numberTarget

    );

    this.showNumberInstruction();

};

KeyEngine.showNumberInstruction = function(){

    const hint =

        document.getElementById(

            "hintBox"

        );

    if(hint){

        hint.innerHTML =

        `Press Number <strong>${this.numberTarget}</strong>`;

    }

    speak(

        "Press number " +

        this.numberTarget

    );

};

KeyEngine.processNumber = function(key){

    this.totalPressed++;

    if(

        key === this.numberTarget

    ){

        this.correctPressed++;

        this.numberCorrect++;

        this.numberCompleted++;

        this.markCorrect();

        this.recordReaction();

        rewardStudent(

            KEYBOARD_CONFIG.rewards.correctKey,

            "Correct Number"

        );

        playSound("correct");

        showToast("Great!");

        updateLessonProgress(

            Math.round(

                (

                    this.numberCompleted/

                    this.numberTotal

                )*100

            )

        );

        setTimeout(()=>{

            this.showNumber();

        },500);

    }

    else{

        this.wrongPressed++;

        this.numberWrong++;

        this.markWrong();

        playSound("wrong");

        showToast(

            "Try Again",

            "warning"

        );

    }

};

KeyEngine.finishNumberLesson = function(){

    this.active = false;

    this.clearHighlight();

    LessonManager.complete();

    showToast(

        "Number Lesson Complete!"

    );

};

KeyEngine.getNumberReport = function(){

    return{

        total:this.numberTotal,

        completed:this.numberCompleted,

        correct:this.numberCorrect,

        wrong:this.numberWrong,

        accuracy:

            this.getAccuracy(),

        reaction:

            this.getAverageReaction()

    };

};

KeyEngine.processKey = function(key){

    if(!this.active){

        return;

    }

    switch(this.lessonType){

        case "findKey":

            this.processFindKey(key);

            break;

        case "numbers":

            this.processNumber(key);

            break;

            case "arrows":

    this.processArrowKey(key);

    break;

    case "special":

    this.processSpecialKey(key);

    break;

        default:

            this.defaultProcess(key);

    }

};

KeyEngine.showNumberCard = function(){

    const area =

        document.getElementById(

            "activityArea"

        );

    if(!area){

        return;

    }

    area.innerHTML = `

        <div class="number-card">

            ${this.numberTarget}

        </div>

    `;

};

this.showNumberCard();

KeyEngine.adjustNumberDifficulty = function(){

    const accuracy =

        this.getAccuracy();

    if(

        accuracy >= 90

    ){

        this.numberTotal = 30;

    }

    else if(

        accuracy < 60

    ){

        this.numberTotal = 15;

    }

};

this.adjustNumberDifficulty();

KeyEngine.getNumberStatistics = function(){

    return{

        lesson:"Number Keys",

        completed:this.numberCompleted,

        total:this.numberTotal,

        accuracy:this.getAccuracy(),

        averageReaction:

            this.getAverageReaction(),

        mistakes:this.numberWrong

    };

};

/* ==========================================================
   LEVEL 4 : SPECIAL KEYS
========================================================== */

KeyEngine.specialKeyList = [
    {
        key: "Space",
        title: "Space Bar",
        instruction: "Press the Space Bar.",
        description: "The Space Bar adds a space between words."
    },
    {
        key: "Enter",
        title: "Enter",
        instruction: "Press the Enter key.",
        description: "The Enter key starts a new line or confirms an action."
    },
    {
        key: "Backspace",
        title: "Backspace",
        instruction: "Press the Backspace key.",
        description: "Backspace removes the character before the cursor."
    },
    {
        key: "Tab",
        title: "Tab",
        instruction: "Press the Tab key.",
        description: "Tab moves to the next field or position."
    },
    {
        key: "Shift",
        title: "Shift",
        instruction: "Press the Shift key.",
        description: "Shift is used for capital letters and special symbols."
    },
    {
        key: "Caps",
        title: "Caps Lock",
        instruction: "Press Caps Lock.",
        description: "Caps Lock keeps letters in uppercase."
    },
    {
        key: "Ctrl",
        title: "Control",
        instruction: "Press the Control key.",
        description: "Control is used with shortcut keys."
    },
    {
        key: "Esc",
        title: "Escape",
        instruction: "Press the Escape key.",
        description: "Escape closes menus or cancels actions."
    },
    {
        key: "Delete",
        title: "Delete",
        instruction: "Press the Delete key.",
        description: "Delete removes the character after the cursor."
    }
];

KeyEngine.specialIndex = 0;
KeyEngine.specialCorrect = 0;
KeyEngine.specialWrong = 0;

KeyEngine.specialKeys = function(){

    this.active = true;

    this.lessonType = "special";

    this.specialIndex = 0;

    this.specialCorrect = 0;

    this.specialWrong = 0;

    this.showSpecialKey();

};

KeyEngine.showSpecialKey = function(){

    if(

        this.specialIndex >=

        this.specialKeyList.length

    ){

        this.finishSpecialLesson();

        return;

    }

    const item =

        this.specialKeyList[

            this.specialIndex

        ];

    this.currentTarget = item.key;

    this.highlight(item.key);

    this.showSpecialCard(item);

};

KeyEngine.showSpecialCard = function(item){

    const area =

        document.getElementById(

            "activityArea"

        );

    area.innerHTML = `

        <div class="special-card">

            <h2>${item.title}</h2>

            <h3>${item.instruction}</h3>

            <p>${item.description}</p>

        </div>

    `;

    document.getElementById(

        "hintBox"

    ).innerHTML =

    item.instruction;

    speak(item.instruction);

};

KeyEngine.processSpecialKey = function(key){

    this.totalPressed++;

    if(

        key.toUpperCase() ===

        this.currentTarget.toUpperCase()

    ){

        this.correctPressed++;

        this.specialCorrect++;

        this.markCorrect();

        this.recordReaction();

        rewardStudent(

            KEYBOARD_CONFIG.rewards.correctKey,

            "Excellent!"

        );

        playSound("correct");

        showToast("Correct!");

        this.specialIndex++;

        updateLessonProgress(

            Math.round(

                (

                    this.specialIndex /

                    this.specialKeyList.length

                ) * 100

            )

        );

        setTimeout(()=>{

            this.showSpecialKey();

        },700);

    }

    else{

        this.wrongPressed++;

        this.specialWrong++;

        this.markWrong();

        playSound("wrong");

        showToast(

            "Try Again",

            "warning"

        );

    }

};

KeyEngine.finishSpecialLesson = function(){

    this.active = false;

    this.clearHighlight();

    LessonManager.complete();

    showToast(

        "Special Keys Lesson Completed!"

    );

};

KeyEngine.getSpecialReport = function(){

    return{

        completed:

            this.specialIndex,

        total:

            this.specialKeyList.length,

        correct:

            this.specialCorrect,

        wrong:

            this.specialWrong,

        accuracy:

            this.getAccuracy(),

        reaction:

            this.getAverageReaction()

    };

};

KeyEngine.spacePractice = function(){

    const area = document.getElementById("activityArea");

    area.innerHTML = `
        <h2>Add a Space</h2>

        <p>Press the Space Bar to separate the words.</p>

        <div class="practice-box">

            HELLO|WORLD

        </div>
    `;
};

/* ==========================================================
   LEVEL 5 : ARROW KEYS
========================================================== */

KeyEngine.arrowState = {

    rows: 7,

    cols: 7,

    player: {
        row: 3,
        col: 3
    },

    goal: {
        row: 0,
        col: 6
    },

    stars: [
        { row:1, col:2 },
        { row:5, col:1 },
        { row:4, col:5 }
    ],

    collected:0,

    totalStars:3
};

KeyEngine.arrowLesson = function(){

    this.active = true;

    this.lessonType = "arrows";

    this.resetArrowBoard();

    this.renderArrowBoard();

    speak("Use the arrow keys to collect all stars.");

};

KeyEngine.resetArrowBoard = function(){

    this.arrowState.player = {

        row:3,

        col:3

    };

    this.arrowState.collected = 0;

    this.arrowState.stars = [

        {row:1,col:2},

        {row:5,col:1},

        {row:4,col:5}

    ];

};

KeyEngine.renderArrowBoard = function(){

    const area =

        document.getElementById(

            "activityArea"

        );

    let html =

    '<div class="arrow-grid">';

    for(

        let r=0;

        r<this.arrowState.rows;

        r++

    ){

        for(

            let c=0;

            c<this.arrowState.cols;

            c++

        ){

            let cls="cell";

            let icon="";

            if(

                r===this.arrowState.goal.row &&

                c===this.arrowState.goal.col

            ){

                cls+=" goal";

                icon="🏁";

            }

            if(

                r===this.arrowState.player.row &&

                c===this.arrowState.player.col

            ){

                cls+=" player";

                icon="😀";

            }

            this.arrowState.stars.forEach(star=>{

                if(

                    star.row===r &&

                    star.col===c

                ){

                    cls+=" star";

                    icon="⭐";

                }

            });

            html +=

            `<div class="${cls}">${icon}</div>`;

        }

    }

    html += "</div>";

    area.innerHTML = html;

};

KeyEngine.movePlayer = function(direction){

    const player =

        this.arrowState.player;

    switch(direction){

        case "ArrowUp":

            if(player.row>0){

                player.row--;

            }

            break;

        case "ArrowDown":

            if(

                player.row<

                this.arrowState.rows-1

            ){

                player.row++;

            }

            break;

        case "ArrowLeft":

            if(player.col>0){

                player.col--;

            }

            break;

        case "ArrowRight":

            if(

                player.col<

                this.arrowState.cols-1

            ){

                player.col++;

            }

            break;

    }

    this.checkStar();

    this.checkGoal();

    this.renderArrowBoard();

};

KeyEngine.checkStar = function(){

    const p =

        this.arrowState.player;

    this.arrowState.stars =

    this.arrowState.stars.filter(star=>{

        if(

            star.row===p.row &&

            star.col===p.col

        ){

            this.arrowState.collected++;

            rewardStudent(

                2,

                "Star Collected"

            );

            playSound("correct");

            return false;

        }

        return true;

    });

};

KeyEngine.checkGoal = function(){

    const p =

        this.arrowState.player;

    if(

        p.row===this.arrowState.goal.row &&

        p.col===this.arrowState.goal.col

    ){

        if(

            this.arrowState.collected===

            this.arrowState.totalStars

        ){

            this.finishArrowLesson();

        }

        else{

            showToast(

                "Collect all stars first!"

            );

        }

    }

};

KeyEngine.finishArrowLesson = function(){

    this.active = false;

    rewardStudent(

        20,

        "Maze Complete"

    );

    LessonManager.complete();

    showToast(

        "Arrow Keys Lesson Complete!"

    );

};

KeyEngine.processArrowKey = function(key){

    if(

        [

        "ArrowUp",

        "ArrowDown",

        "ArrowLeft",

        "ArrowRight"

        ].includes(key)

    ){

        this.movePlayer(key);

    }

};

KeyEngine.getArrowReport = function(){

    return{

        starsCollected:

            this.arrowState.collected,

        totalStars:

            this.arrowState.totalStars,

        completed:

            this.arrowState.collected===

            this.arrowState.totalStars

    };

};

"use strict";

/* ==========================================================
   KEY ENGINE
   PART 6
   Utilities • Analytics • Accessibility
========================================================== */

KeyEngine.session = {

    startTime:0,

    endTime:0,

    totalTime:0,

    paused:false,

    hintsUsed:0,

    voiceUsed:0,

    retries:0

};

KeyEngine.startSession=function(){

    this.session.startTime=Date.now();

    this.session.paused=false;

};

KeyEngine.endSession=function(){

    this.session.endTime=Date.now();

    this.session.totalTime=

        this.session.endTime-

        this.session.startTime;

};

KeyEngine.pause=function(){

    this.session.paused=true;

};

KeyEngine.resume=function(){

    this.session.paused=false;

};

KeyEngine.showHint=function(){

    this.session.hintsUsed++;

    if(this.currentTarget){

        showToast(

            "Look for: " +

            this.currentTarget

        );

        this.highlight(

            this.currentTarget

        );

    }

};

KeyEngine.repeatVoice=function(){

    this.session.voiceUsed++;

    if(this.currentTarget){

        speak(

            "Press " +

            this.currentTarget

        );

    }

};

KeyEngine.adjustDifficulty=function(){

    const accuracy=

        this.getAccuracy();

    if(accuracy>=95){

        this.difficulty="hard";

    }

    else if(accuracy>=75){

        this.difficulty="medium";

    }

    else{

        this.difficulty="easy";

    }

};

KeyEngine.keyUsage={};

KeyEngine.recordKeyUsage=function(key){

    if(

        !this.keyUsage[key]

    ){

        this.keyUsage[key]=0;

    }

    this.keyUsage[key]++;

};

this.recordKeyUsage(key);

KeyEngine.getTeacherAnalytics=function(){

    return{

        lesson:

            this.lessonType,

        totalPressed:

            this.totalPressed,

        correct:

            this.correctPressed,

        wrong:

            this.wrongPressed,

        accuracy:

            this.getAccuracy(),

        reactionTime:

            this.getAverageReaction(),

        totalTime:

            this.session.totalTime,

        hints:

            this.session.hintsUsed,

        voiceRepeats:

            this.session.voiceUsed,

        retries:

            this.session.retries,

        difficulty:

            this.difficulty,

        keyUsage:

            this.keyUsage

    };

};

KeyEngine.exportReport=function(){

    return JSON.stringify(

        this.getTeacherAnalytics(),

        null,

        4

    );

};

KeyEngine.saveAnalytics=function(){

    localStorage.setItem(

        "keyboardAnalytics",

        this.exportReport()

    );

};

KeyEngine.loadAnalytics=function(){

    const data=

        localStorage.getItem(

            "keyboardAnalytics"

        );

    if(data){

        return JSON.parse(data);

    }

    return null;

};

KeyEngine.enableHighContrast=function(){

    document.body.classList.add(

        "high-contrast"

    );

};

KeyEngine.disableHighContrast=function(){

    document.body.classList.remove(

        "high-contrast"

    );

};

KeyEngine.largeKeys=function(enable){

    document

    .querySelectorAll(".key")

    .forEach(key=>{

        if(enable){

            key.classList.add(

                "large-key"

            );

        }

        else{

            key.classList.remove(

                "large-key"

            );

        }

    });

};

KeyEngine.resetCurrentLesson=function(){

    this.active=false;

    this.currentTarget=null;

    this.clearHighlight();

    LessonManager.reset();

};

KeyEngine.destroy=function(){

    this.reset();

    this.session={

        startTime:0,

        endTime:0,

        totalTime:0,

        paused:false,

        hintsUsed:0,

        voiceUsed:0,

        retries:0

    };

    this.keyUsage={};

};

KeyEngine.healthCheck=function(){

    return{

        initialized:

            this.layout!==undefined,

        active:

            this.active,

        lesson:

            this.lessonType,

        target:

            this.currentTarget,

        accuracy:

            this.getAccuracy(),

        averageReaction:

            this.getAverageReaction()

    };

};

KeyEngine.debug=function(){

    console.table(

        this.healthCheck()

    );

};

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        KeyEngine.initialize();

    }

);