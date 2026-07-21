"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Typing Engine
   Level 6 - Letter Typing
========================================================== */

const TypingEngine = {

    active:false,

    lessonType:null,

    currentLetter:null,

    letterIndex:0,

    completed:0,

    totalLetters:26,

    correct:0,

    wrong:0,

    typedText:"",

    startTime:0,

    endTime:0,

    reactionTimes:[],

    currentPrompt:null

};

TypingEngine.lettersList = [

    "A","B","C","D","E","F","G","H","I","J",

    "K","L","M","N","O","P","Q","R","S","T",

    "U","V","W","X","Y","Z"

];

TypingEngine.letters = function(){

    this.active = true;

    this.lessonType = "letters";

    this.completed = 0;

    this.correct = 0;

    this.wrong = 0;

    this.reactionTimes = [];

    this.showTypingArea();

    this.nextLetter();

};

TypingEngine.showTypingArea = function(){

    const area = document.getElementById("activityArea");

    area.innerHTML = `

        <div class="typing-container">

            <div id="typingPrompt" class="typing-prompt"></div>

            <input
                id="typingInput"
                class="typing-input"
                type="text"
                maxlength="1"
                autocomplete="off"
                autofocus
            >

            <div id="typingFeedback"
                 class="typing-feedback">
            </div>

        </div>

    `;

    const input = document.getElementById("typingInput");

    input.focus();

    input.addEventListener(

        "input",

        (e)=>{

            this.checkLetter(

                e.target.value

            );

        }

    );

};

TypingEngine.nextLetter = function(){

    if(

        this.completed >=

        this.totalLetters

    ){

        this.finishLetters();

        return;

    }

    this.currentLetter =

        this.lettersList[

            this.letterIndex %

            this.lettersList.length

        ];

    document.getElementById(

        "typingPrompt"

    ).innerHTML =

    `<h1>${this.currentLetter}</h1>`;

    document.getElementById(

        "typingInput"

    ).value = "";

    this.startTime = Date.now();

    speak(

        "Type letter " +

        this.currentLetter

    );

};

TypingEngine.checkLetter = function(value){

    if(

        value.length===0

    ){

        return;

    }

    this.endTime = Date.now();

    this.reactionTimes.push(

        this.endTime -

        this.startTime

    );

    if(

        value.toUpperCase()===

        this.currentLetter

    ){

        this.correct++;

        this.completed++;

        rewardStudent(

            1,

            randomPraise()

        );

        playSound("correct");

        this.showFeedback(

            true

        );

        updateLessonProgress(

            Math.round(

                (

                    this.completed/

                    this.totalLetters

                )*100

            )

        );

        this.letterIndex++;

        setTimeout(()=>{

            this.nextLetter();

        },500);

    }

    else{

        this.wrong++;

        playSound("wrong");

        this.showFeedback(

            false

        );

        document

        .getElementById(

            "typingInput"

        ).value="";

    }

};

TypingEngine.showFeedback = function(correct){

    const box =

        document.getElementById(

            "typingFeedback"

        );

    if(correct){

        box.innerHTML =

        "✅ Excellent!";

        box.style.color="#22C55E";

    }

    else{

        box.innerHTML =

        "❌ Try Again";

        box.style.color="#EF4444";

    }

};

TypingEngine.finishLetters = function(){

    this.active = false;

    LessonManager.complete();

    showToast(

        "Letter Typing Completed!"

    );

};

TypingEngine.getAccuracy = function(){

    const total =

        this.correct +

        this.wrong;

    if(total===0){

        return 100;

    }

    return Math.round(

        (

            this.correct/

            total

        )*100

    );

};

TypingEngine.getAverageReaction = function(){

    if(

        this.reactionTimes.length===0

    ){

        return 0;

    }

    const total =

        this.reactionTimes.reduce(

            (a,b)=>a+b,

            0

        );

    return Math.round(

        total/

        this.reactionTimes.length

    );

};

TypingEngine.getLetterReport = function(){

    return{

        lesson:"Letter Typing",

        completed:this.completed,

        total:this.totalLetters,

        correct:this.correct,

        wrong:this.wrong,

        accuracy:this.getAccuracy(),

        averageReaction:

            this.getAverageReaction()

    };

};

TypingEngine.reset = function(){

    this.active = false;

    this.completed = 0;

    this.correct = 0;

    this.wrong = 0;

    this.letterIndex = 0;

    this.reactionTimes = [];

};

/* ==========================================================
   LEVEL 7 : WORD TYPING
========================================================== */

TypingEngine.wordCategories = {

    animals: [
        "CAT","DOG","LION","FISH","BIRD",
        "HORSE","TIGER","SHEEP"
    ],

    fruits: [
        "APPLE","MANGO","GRAPES","BANANA",
        "PEAR","ORANGE","GUAVA"
    ],

    colors: [
        "RED","BLUE","GREEN","BLACK",
        "WHITE","PINK","YELLOW"
    ],

    computer: [
        "MOUSE","SCREEN","KEYBOARD",
        "WINDOW","BUTTON","CLICK"
    ]

};

TypingEngine.currentWord = "";

TypingEngine.wordIndex = 0;

TypingEngine.wordCorrect = 0;

TypingEngine.wordWrong = 0;

TypingEngine.wordCompleted = 0;

TypingEngine.totalWords = 15;

TypingEngine.words = function(){

    this.active = true;

    this.lessonType = "words";

    this.wordCompleted = 0;

    this.wordCorrect = 0;

    this.wordWrong = 0;

    this.showWordArea();

    this.nextWord();

};

TypingEngine.showWordArea = function(){

    const area = document.getElementById("activityArea");

    area.innerHTML = `

        <div class="word-container">

            <div id="wordPrompt"
                 class="word-prompt"></div>

            <input
                id="wordInput"
                class="word-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
            >

            <div id="wordFeedback"
                 class="typing-feedback"></div>

        </div>

    `;

    const input = document.getElementById("wordInput");

    input.focus();

    input.addEventListener("input",()=>{

        this.validateWord();

    });

};

TypingEngine.randomWord = function(){

    const groups =

        Object.keys(this.wordCategories);

    const group =

        groups[

            Math.floor(

                Math.random() *

                groups.length

            )

        ];

    const list =

        this.wordCategories[group];

    return list[

        Math.floor(

            Math.random() *

            list.length

        )

    ];

};

TypingEngine.nextWord = function(){

    if(

        this.wordCompleted >=

        this.totalWords

    ){

        this.finishWords();

        return;

    }

    this.currentWord =

        this.randomWord();

    document.getElementById(

        "wordPrompt"

    ).innerHTML =

    `<h1>${this.currentWord}</h1>`;

    document.getElementById(

        "wordInput"

    ).value = "";

    this.startTime = Date.now();

    speak(

        "Type the word " +

        this.currentWord

    );

};

TypingEngine.validateWord = function(){

    const input =

        document.getElementById(

            "wordInput"

        );

    const value =

        input.value.toUpperCase();

    this.highlightCharacters(value);

    if(

        value ===

        this.currentWord

    ){

        this.wordCorrect++;

        this.wordCompleted++;

        rewardStudent(

            3,

            randomPraise()

        );

        playSound("correct");

        this.showWordFeedback(true);

        updateLessonProgress(

            Math.round(

                (

                    this.wordCompleted/

                    this.totalWords

                )*100

            )

        );

        setTimeout(()=>{

            this.nextWord();

        },600);

    }

    else if(

        value.length >=

        this.currentWord.length

    ){

        this.wordWrong++;

        playSound("wrong");

        this.showWordFeedback(false);

    }

};

TypingEngine.highlightCharacters = function(value){

    let html = "";

    for(

        let i=0;

        i<this.currentWord.length;

        i++

    ){

        const expected =

            this.currentWord[i];

        const typed =

            value[i] || "";

        if(

            typed === ""

        ){

            html +=

            `<span>${expected}</span>`;

        }

        else if(

            typed === expected

        ){

            html +=

            `<span class="correct-letter">${expected}</span>`;

        }

        else{

            html +=

            `<span class="wrong-letter">${expected}</span>`;

        }

    }

    document.getElementById(

        "wordPrompt"

    ).innerHTML = html;

};

TypingEngine.showWordFeedback = function(correct){

    const box =

        document.getElementById(

            "wordFeedback"

        );

    if(correct){

        box.innerHTML =

            "🎉 Great Job!";

        box.style.color = "#22C55E";

    }

    else{

        box.innerHTML =

            "❌ Check the spelling";

        box.style.color = "#EF4444";

    }

};

TypingEngine.showWordHint = function(){

    const first =

        this.currentWord[0];

    showToast(

        "Hint: Starts with " +

        first

    );

    speak(

        "The word starts with " +

        first

    );

};

TypingEngine.finishWords = function(){

    this.active = false;

    LessonManager.complete();

    showToast(

        "Word Typing Completed!"

    );

};

TypingEngine.getWordAccuracy = function(){

    const total =

        this.wordCorrect +

        this.wordWrong;

    if(total===0){

        return 100;

    }

    return Math.round(

        (

            this.wordCorrect/

            total

        )*100

    );

};

TypingEngine.getWordReport = function(){

    return{

        lesson:"Word Typing",

        completed:this.wordCompleted,

        total:this.totalWords,

        accuracy:this.getWordAccuracy(),

        correct:this.wordCorrect,

        wrong:this.wordWrong

    };

};

/* ==========================================================
   LEVEL 8 : SENTENCE TYPING
   Core Engine
========================================================== */

TypingEngine.sentences = [

    "I LIKE MY COMPUTER.",

    "THE MOUSE IS ON THE TABLE.",

    "PRESS THE ENTER KEY.",

    "THE KEYBOARD HAS MANY KEYS.",

    "I CAN TYPE MY NAME.",

    "TODAY IS A GOOD DAY.",

    "THE SCREEN IS BRIGHT.",

    "I LOVE LEARNING COMPUTERS.",

    "PLEASE CLICK THE BUTTON.",

    "I AM USING THE KEYBOARD."

];

TypingEngine.currentSentence = "";

TypingEngine.currentIndex = 0;

TypingEngine.completedSentences = 0;

TypingEngine.totalSentenceTarget = 10;

TypingEngine.correctCharacters = 0;

TypingEngine.wrongCharacters = 0;

TypingEngine.totalCharacters = 0;

TypingEngine.startTypingTime = 0;

TypingEngine.finishedTypingTime = 0;

TypingEngine.sentencesLesson=function(){

    this.active=true;

    this.lessonType="sentences";

    this.completedSentences=0;

    this.correctCharacters=0;

    this.wrongCharacters=0;

    this.showSentenceUI();

    this.nextSentence();

};

TypingEngine.showSentenceUI=function(){

    const area=

    document.getElementById(

        "activityArea"

    );

    area.innerHTML=`

    <div class="sentence-container">

        <div id="sentencePrompt"

             class="sentence-prompt">

        </div>

        <textarea

            id="sentenceInput"

            class="sentence-input"

            rows="4"

            autocomplete="off"

            spellcheck="false">

        </textarea>

        <div

            id="sentenceFeedback"

            class="typing-feedback">

        </div>

    </div>

    `;

    const input=

    document.getElementById(

        "sentenceInput"

    );

    input.focus();

    input.addEventListener(

        "input",

        ()=>{

            this.validateSentence();

        }

    );

};

TypingEngine.nextSentence=function(){

    if(

        this.completedSentences>=

        this.totalSentenceTarget

    ){

        this.finishSentenceLesson();

        return;

    }

    this.currentSentence=

    this.sentences[

        Math.floor(

            Math.random()*

            this.sentences.length

        )

    ];

    this.totalCharacters=

        this.currentSentence.length;

    this.startTypingTime=

        Date.now();

    document.getElementById(

        "sentenceInput"

    ).value="";

    this.renderSentence();

    speak(

        this.currentSentence

    );

};

TypingEngine.renderSentence=function(){

    let html="";

    for(

        const ch of

        this.currentSentence

    ){

        html+=

        `<span>${ch}</span>`;

    }

    document.getElementById(

        "sentencePrompt"

    ).innerHTML=html;

};

TypingEngine.validateSentence=function(){

    const input=

    document.getElementById(

        "sentenceInput"

    ).value.toUpperCase();

    let html="";

    let correct=0;

    for(

        let i=0;

        i<this.currentSentence.length;

        i++

    ){

        const expected=

        this.currentSentence[i];

        const typed=

        input[i]||"";

        if(typed===""){

            html+=

            `<span>${expected}</span>`;

        }

        else if(

            typed===expected

        ){

            html+=

            `<span class="correct-letter">

            ${expected}

            </span>`;

            correct++;

        }

        else{

    this.recordError(expected);

}

    }

    this.correctCharacters=correct;

    this.wrongCharacters=

        input.length-correct;

    document.getElementById(

        "sentencePrompt"

    ).innerHTML=html;

    if(

        input===

        this.currentSentence

    ){

        this.completeSentence();

    }

};

TypingEngine.completeSentence=function(){

    this.stopTimer();

this.calculateWPM();

this.calculateCPM();

this.calculateAccuracy();

    this.finishedTypingTime=

        Date.now();

    rewardStudent(

        10,

        "Sentence Complete"

    );

    playSound(

        "correct"

    );

    showToast(

        "Excellent!"

    );

    this.completedSentences++;

    updateLessonProgress(

        Math.round(

            (

                this.completedSentences/

                this.totalSentenceTarget

            )*100

        )

    );

    setTimeout(()=>{

        this.nextSentence();

    },800);

};

TypingEngine.finishSentenceLesson=function(){

    this.active=false;

    this.checkBadges();

this.updateDifficulty();

this.generateCertificate();

this.saveReport();

LessonManager.complete();

    showToast(

        "Sentence Typing Completed!"

    );

};

TypingEngine.repeatSentence=function(){

    speak(

        this.currentSentence

    );

};

TypingEngine.skipSentence=function(){

    this.nextSentence();

};

/* ==========================================================
   LEVEL 8 : PERFORMANCE METRICS
========================================================== */

TypingEngine.statistics = {

    totalWords:0,

    totalCharacters:0,

    correctCharacters:0,

    wrongCharacters:0,

    backspaceCount:0,

    startTime:0,

    endTime:0,

    elapsedTime:0,

    wpm:0,

    cpm:0,

    accuracy:100

};

TypingEngine.startTimer = function(){

    this.statistics.startTime = Date.now();

};

this.startTimer();

TypingEngine.stopTimer = function(){

    this.statistics.endTime = Date.now();

    this.statistics.elapsedTime =

        (this.statistics.endTime -

        this.statistics.startTime) / 1000;

};

TypingEngine.calculateWPM = function(){

    const minutes =

        this.statistics.elapsedTime / 60;

    if(minutes <= 0){

        return 0;

    }

    const words =

        this.currentSentence.trim()

        .split(/\s+/).length;

    this.statistics.wpm =

        Math.round(words / minutes);

    return this.statistics.wpm;

};

TypingEngine.calculateCPM = function(){

    const minutes =

        this.statistics.elapsedTime / 60;

    if(minutes <= 0){

        return 0;

    }

    this.statistics.cpm =

        Math.round(

            this.correctCharacters /

            minutes

        );

    return this.statistics.cpm;

};

TypingEngine.calculateAccuracy = function(){

    const total =

        this.correctCharacters +

        this.wrongCharacters;

    if(total === 0){

        return 100;

    }

    this.statistics.accuracy =

        Math.round(

            (

                this.correctCharacters /

                total

            ) * 100

        );

    return this.statistics.accuracy;

};

TypingEngine.trackBackspace = function(event){

    if(event.key === "Backspace"){

        this.statistics.backspaceCount++;

    }

};

input.addEventListener(

    "keydown",

    (e)=>{

        this.trackBackspace(e);

    }

);

TypingEngine.errorMap = {};

TypingEngine.recordError = function(expected){

    if(

        !this.errorMap[expected]

    ){

        this.errorMap[expected] = 0;

    }

    this.errorMap[expected]++;

};

TypingEngine.calculateScore = function(){

    return Math.round(

        (

            this.calculateAccuracy() * 0.6 +

            this.calculateWPM() * 0.4

        )

    );

};

TypingEngine.updateStatistics = function(){

    const panel =

        document.getElementById(

            "typingStats"

        );

    if(!panel){

        return;

    }

    panel.innerHTML = `

        <div class="stat-item">

            WPM

            <strong>${this.calculateWPM()}</strong>

        </div>

        <div class="stat-item">

            CPM

            <strong>${this.calculateCPM()}</strong>

        </div>

        <div class="stat-item">

            Accuracy

            <strong>${this.calculateAccuracy()}%</strong>

        </div>

    `;

};

this.updateStatistics();

TypingEngine.performanceLevel = function(){

    const accuracy =

        this.calculateAccuracy();

    if(accuracy >= 95){

        return "Excellent";

    }

    if(accuracy >= 85){

        return "Good";

    }

    if(accuracy >= 70){

        return "Average";

    }

    return "Needs Practice";

};

TypingEngine.getTeacherStatistics = function(){

    return{

        lesson:"Sentence Typing",

        completed:

            this.completedSentences,

        accuracy:

            this.calculateAccuracy(),

        wpm:

            this.calculateWPM(),

        cpm:

            this.calculateCPM(),

        score:

            this.calculateScore(),

        rating:

            this.performanceLevel(),

        backspaces:

            this.statistics.backspaceCount,

        errorMap:

            this.errorMap

    };

};

TypingEngine.exportTypingReport = function(){

    return JSON.stringify(

        this.getTeacherStatistics(),

        null,

        4

    );

};

TypingEngine.saveReport = function(){

    localStorage.setItem(

        "typingReport",

        this.exportTypingReport()

    );

};

TypingEngine.loadReport = function(){

    return JSON.parse(

        localStorage.getItem(

            "typingReport"

        )

    );

};

/* ==========================================================
   LEVEL 8
   FINAL ENGINE
   Rewards • Accessibility • Adaptive Learning
========================================================== */

TypingEngine.session={

    completedLessons:0,

    earnedStars:0,

    earnedBadges:[],

    difficulty:"easy",

    certificate:false,

    paused:false,

    started:false

};

TypingEngine.startSession=function(){

    this.session.started=true;

    this.session.paused=false;

    this.statistics.startTime=Date.now();

};

TypingEngine.pause=function(){

    this.session.paused=true;

    document.getElementById(

        "sentenceInput"

    ).disabled=true;

};

TypingEngine.resume=function(){

    this.session.paused=false;

    document.getElementById(

        "sentenceInput"

    ).disabled=false;

    document.getElementById(

        "sentenceInput"

    ).focus();

};

TypingEngine.rewardAnimation=function(){

    const reward=document.createElement("div");

    reward.className="reward-animation";

    reward.innerHTML="⭐";

    document.body.appendChild(reward);

    setTimeout(()=>{

        reward.remove();

    },1800);

};

TypingEngine.giveStars=function(amount){

    this.session.earnedStars+=amount;

    this.rewardAnimation();

};

TypingEngine.unlockBadge=function(name){

    if(

        this.session.earnedBadges.includes(name)

    ){

        return;

    }

    this.session.earnedBadges.push(name);

    showToast(

        "🏅 Badge Unlocked: "+name

    );

};

TypingEngine.checkBadges=function(){

    if(

        this.calculateAccuracy()>=95

    ){

        this.unlockBadge(

            "Accuracy Master"

        );

    }

    if(

        this.calculateWPM()>=25

    ){

        this.unlockBadge(

            "Fast Typist"

        );

    }

    if(

        this.statistics.backspaceCount===0

    ){

        this.unlockBadge(

            "Perfect Typing"

        );

    }

};

TypingEngine.updateDifficulty=function(){

    const accuracy=

        this.calculateAccuracy();

    if(accuracy>=95){

        this.session.difficulty="hard";

    }

    else if(accuracy>=80){

        this.session.difficulty="medium";

    }

    else{

        this.session.difficulty="easy";

    }

};

TypingEngine.enableAccessibility=function(){

    document.body.classList.add(

        "typing-accessibility"

    );

};

TypingEngine.disableAccessibility=function(){

    document.body.classList.remove(

        "typing-accessibility"

    );

};

TypingEngine.repeatAudio=function(){

    speak(

        this.currentSentence

    );

};

TypingEngine.showHint=function(){

    showToast(

        "Hint: Look at the highlighted letters."

    );

};

TypingEngine.generateCertificate=function(){

    if(

        this.completedSentences<

        this.totalSentenceTarget

    ){

        return;

    }

    this.session.certificate=true;

    showToast(

        "🎉 Certificate Earned"

    );

};

TypingEngine.getSessionReport=function(){

    return{

        stars:

            this.session.earnedStars,

        badges:

            this.session.earnedBadges,

        difficulty:

            this.session.difficulty,

        certificate:

            this.session.certificate,

        accuracy:

            this.calculateAccuracy(),

        wpm:

            this.calculateWPM(),

        cpm:

            this.calculateCPM()

    };

};

TypingEngine.exportProgress=function(){

    return JSON.stringify({

        statistics:this.statistics,

        report:this.getSessionReport()

    },null,4);

};

TypingEngine.saveProgress=function(){

    localStorage.setItem(

        "typingProgress",

        this.exportProgress()

    );

};

TypingEngine.loadProgress=function(){

    const data=

        localStorage.getItem(

            "typingProgress"

        );

    if(!data){

        return;

    }

    return JSON.parse(data);

};

TypingEngine.destroy=function(){

    this.active=false;

    this.completed=0;

    this.correct=0;

    this.wrong=0;

    this.currentSentence="";

    this.statistics={};

    this.session={};

};

/* ==========================================================
   GAME 2 : KEYBOARD TREASURE HUNT
========================================================== */

GameEngine.treasure = {

    targetKey:null,

    found:0,

    total:15,

    coins:0,

    keyboardKeys:[
        "A","B","C","D","E","F","G","H","I","J",
        "K","L","M","N","O","P","Q","R","S","T",
        "U","V","W","X","Y","Z",
        "1","2","3","4","5","6","7","8","9","0",
        "Enter","Space","Backspace","Shift","Tab"
    ]

};

GameEngine.treasureGame=function(){

    const area=document.getElementById("activityArea");

    area.innerHTML=`

    <div class="game-header">

        <div>⏱ Time:
            <span id="gameTimer">60</span>
        </div>

        <div>🪙 Coins:
            <span id="coinCount">0</span>
        </div>

        <div>⭐ Found:
            <span id="foundCount">0</span> /
            ${this.treasure.total}
        </div>

    </div>

    <h2 id="treasureInstruction"></h2>

    <div id="treasureKeyboard"
         class="treasure-keyboard">
    </div>

    `;

    this.treasure.found=0;
    this.treasure.coins=0;

    this.drawTreasureKeyboard();

    this.chooseTreasure();

    this.startTimer();

};

GameEngine.drawTreasureKeyboard=function(){

    const board=document.getElementById(
        "treasureKeyboard"
    );

    board.innerHTML="";

    this.treasure.keyboardKeys.forEach(key=>{

        const btn=document.createElement("button");

        btn.className="treasure-key";

        btn.innerHTML=key;

        btn.dataset.key=key;

        btn.onclick=()=>{

            this.checkTreasure(key,btn);

        };

        board.appendChild(btn);

    });

};

GameEngine.chooseTreasure=function(){

    const list=this.treasure.keyboardKeys;

    this.treasure.targetKey=

        list[
            Math.floor(
                Math.random()*list.length
            )
        ];

    document.getElementById(
        "treasureInstruction"
    ).innerHTML=

    `🔍 Find the key:
    <strong>${this.treasure.targetKey}</strong>`;

    speak(

        "Find the key " +

        this.treasure.targetKey

    );

};

GameEngine.checkTreasure=function(key,button){

    if(key===this.treasure.targetKey){

        button.classList.add("correct");

        this.score+=10;

        this.treasure.coins+=5;

        this.treasure.found++;

        this.correctAnswers++;

        rewardStudent(

            5,

            "Treasure Found"

        );

        playSound("correct");

        showToast("🎉 Great!");

        document.getElementById(
            "coinCount"
        ).innerHTML=

        this.treasure.coins;

        document.getElementById(
            "foundCount"
        ).innerHTML=

        this.treasure.found;

        if(

            this.treasure.found>=

            this.treasure.total

        ){

            this.finishTreasure();

            return;

        }

        setTimeout(()=>{

            button.classList.remove(

                "correct"

            );

            this.chooseTreasure();

        },600);

    }

    else{

        this.wrongAnswers++;

        button.classList.add("wrong");

        playSound("wrong");

        showToast(

            "Try Again",

            "warning"

        );

        setTimeout(()=>{

            button.classList.remove(

                "wrong"

            );

        },400);

    }

};

GameEngine.finishTreasure=function(){

    clearInterval(this.timer);

    this.active=false;

    rewardStudent(

        25,

        "Treasure Hunter"

    );

    showToast(

        "🏆 Treasure Hunt Completed!"

    );

    LessonManager.complete();

};

GameEngine.getTreasureReport=function(){

    return{

        score:this.score,

        coins:this.treasure.coins,

        found:this.treasure.found,

        total:this.treasure.total,

        accuracy:Math.round(

            (

                this.correctAnswers/

                (

                    this.correctAnswers+

                    this.wrongAnswers

                )

            )*100

        )

    };

};

/* ==========================================================
   GAME 3 : MEMORY MATCH
========================================================== */

GameEngine.memory = {

    cards:[],

    firstCard:null,

    secondCard:null,

    lockBoard:false,

    matches:0,

    totalPairs:8,

    attempts:0

};

GameEngine.memoryItems = [

    "🖱️","🖱️",

    "⌨️","⌨️",

    "🖥️","🖥️",

    "💾","💾",

    "🖨️","🖨️",

    "🎧","🎧",

    "📁","📁",

    "🌐","🌐"

];

GameEngine.memoryGame=function(){

    this.memory.matches=0;

    this.memory.attempts=0;

    this.memory.firstCard=null;

    this.memory.secondCard=null;

    this.memory.lockBoard=false;

    this.memory.cards=[

        ...this.memoryItems

    ];

    this.shuffleMemory();

    this.renderMemory();

    this.startTimer();

};

GameEngine.shuffleMemory=function(){

    for(

        let i=this.memory.cards.length-1;

        i>0;

        i--

    ){

        const j=Math.floor(

            Math.random()*(i+1)

        );

        [

            this.memory.cards[i],

            this.memory.cards[j]

        ]=[

            this.memory.cards[j],

            this.memory.cards[i]

        ];

    }

};

GameEngine.renderMemory=function(){

    const area=

    document.getElementById(

        "activityArea"

    );

    let html=`

    <div class="game-header">

        <div>

        Time:

        <span id="gameTimer">60</span>

        </div>

        <div>

        Matches:

        <span id="matchCount">

        0

        </span>

        /

        ${this.memory.totalPairs}

        </div>

    </div>

    <div

    class="memory-grid">

    `;

    this.memory.cards.forEach(

        (item,index)=>{

        html+=`

        <div

        class="memory-card"

        data-index="${index}"

        onclick="GameEngine.flipCard(${index})">

        <div class="front">

        ?

        </div>

        <div class="back">

        ${item}

        </div>

        </div>

        `;

    });

    html+="</div>";

    area.innerHTML=html;

};

GameEngine.flipCard=function(index){

    if(

        this.memory.lockBoard

    ){

        return;

    }

    const cards=

    document.querySelectorAll(

        ".memory-card"

    );

    const card=cards[index];

    if(

        card.classList.contains(

            "matched"

        )

    ){

        return;

    }

    card.classList.add(

        "flip"

    );

    if(

        !this.memory.firstCard

    ){

        this.memory.firstCard={

            index,

            value:

            this.memory.cards[index]

        };

        return;

    }

    this.memory.secondCard={

        index,

        value:

        this.memory.cards[index]

    };

    this.memory.attempts++;

    this.checkMemory();

};

GameEngine.checkMemory=function(){

    this.memory.lockBoard=true;

    const first=this.memory.firstCard;

    const second=this.memory.secondCard;

    const cards=

    document.querySelectorAll(

        ".memory-card"

    );

    if(

        first.value===second.value

    ){

        cards[first.index]

        .classList.add(

            "matched"

        );

        cards[second.index]

        .classList.add(

            "matched"

        );

        this.memory.matches++;

        this.score+=20;

        rewardStudent(

            5,

            "Match Found"

        );

        playSound(

            "correct"

        );

        document.getElementById(

            "matchCount"

        ).innerHTML=

        this.memory.matches;

        this.resetMemoryTurn();

        if(

            this.memory.matches===

            this.memory.totalPairs

        ){

            this.finishMemory();

        }

    }

    else{

        playSound(

            "wrong"

        );

        setTimeout(()=>{

            cards[first.index]

            .classList.remove(

                "flip"

            );

            cards[second.index]

            .classList.remove(

                "flip"

            );

            this.resetMemoryTurn();

        },800);

    }

};

GameEngine.resetMemoryTurn=function(){

    this.memory.firstCard=null;

    this.memory.secondCard=null;

    this.memory.lockBoard=false;

};

GameEngine.finishMemory=function(){

    clearInterval(

        this.timer

    );

    rewardStudent(

        30,

        "Memory Champion"

    );

    showToast(

        "🏆 Memory Game Complete!"

    );

    LessonManager.complete();

};

GameEngine.getMemoryReport=function(){

    return{

        score:this.score,

        matches:

        this.memory.matches,

        attempts:

        this.memory.attempts,

        accuracy:Math.round(

        (

        this.memory.matches/

        this.memory.attempts

        )*100

        )

    };

};

/* ==========================================================
   GAME 4 : TYPING RACE
========================================================== */

GameEngine.typingRaceData = {

    sentences:[
        "I LOVE COMPUTERS",
        "THE MOUSE IS FAST",
        "PRESS THE ENTER KEY",
        "KEYBOARD HELPS ME TYPE",
        "LEARNING IS FUN",
        "I CAN USE A COMPUTER",
        "THE SCREEN IS BRIGHT",
        "TYPE EVERY LETTER CAREFULLY",
        "WELCOME TO THE COMPUTER LAB",
        "PRACTICE MAKES YOU BETTER"
    ],

    currentSentence:"",

    typedText:"",

    completed:0,

    mistakes:0,

    wordsTyped:0,

    startTime:0,

    endTime:0,

    wpm:0,

    accuracy:100

};

GameEngine.typingRace=function(){

    const area=document.getElementById("activityArea");

    area.innerHTML=`

    <div class="game-header">

        <div>⏱ <span id="gameTimer">60</span>s</div>

        <div>🏆 <span id="raceScore">0</span></div>

    </div>

    <div class="typing-race">

        <div id="raceSentence"
             class="race-sentence">
        </div>

        <textarea
            id="raceInput"
            class="race-input"
            rows="4"
            autocomplete="off"
            spellcheck="false">
        </textarea>

        <div class="progress-bar">

            <div id="raceProgress"
                 class="progress-fill">
            </div>

        </div>

        <div id="raceStats"
             class="race-stats">
        </div>

    </div>

    `;

    this.startTimer();

    this.nextRaceSentence();

};

GameEngine.nextRaceSentence=function(){

    const list=this.typingRaceData.sentences;

    this.typingRaceData.currentSentence=

        list[
            Math.floor(
                Math.random()*list.length
            )
        ];

    this.typingRaceData.startTime=Date.now();

    document.getElementById(

        "raceSentence"

    ).innerHTML=

    this.typingRaceData.currentSentence;

    const input=document.getElementById(

        "raceInput"

    );

    input.value="";

    input.focus();

    input.oninput=()=>{

        this.checkTypingRace();

    };

};

GameEngine.checkTypingRace=function(){

    const input=

    document.getElementById(

        "raceInput"

    ).value.toUpperCase();

    const expected=

        this.typingRaceData.currentSentence;

    let correct=0;

    let html="";

    for(let i=0;i<expected.length;i++){

        const e=expected[i];

        const t=input[i]||"";

        if(t===""){

            html+=`<span>${e}</span>`;

        }

        else if(t===e){

            html+=`<span class="correct-letter">${e}</span>`;

            correct++;

        }

        else{

            html+=`<span class="wrong-letter">${e}</span>`;

        }

    }

    document.getElementById(

        "raceSentence"

    ).innerHTML=html;

    this.updateRaceProgress(

        correct,

        expected.length

    );

    if(input===expected){

        this.finishSentenceRace();

    }

};

GameEngine.updateRaceProgress=function(correct,total){

    const percent=

        Math.round(

            (correct/total)*100

        );

    document.getElementById(

        "raceProgress"

    ).style.width=

        percent+"%";

};

GameEngine.finishSentenceRace=function(){

    this.typingRaceData.endTime=

        Date.now();

    const seconds=

        (

            this.typingRaceData.endTime-

            this.typingRaceData.startTime

        )/1000;

    const words=

        this.typingRaceData.currentSentence

        .split(" ").length;

    const minutes=

        seconds/60;

    this.typingRaceData.wpm=

        Math.round(

            words/minutes

        );

    this.score+=50;

    this.correctAnswers++;

    rewardStudent(

        10,

        "Typing Complete"

    );

    playSound("correct");

    this.showRaceStats();

    setTimeout(()=>{

        this.nextRaceSentence();

    },1200);

};

GameEngine.showRaceStats=function(){

    const stats=document.getElementById(

        "raceStats"

    );

    stats.innerHTML=`

        <div>⚡ WPM:
            ${this.typingRaceData.wpm}
        </div>

        <div>🏆 Score:
            ${this.score}
        </div>

    `;

};

GameEngine.finishTypingRace=function(){

    clearInterval(this.timer);

    LessonManager.complete();

    rewardStudent(

        30,

        "Typing Racer"

    );

    showToast(

        "🏁 Race Finished!"

    );

};

GameEngine.getTypingRaceReport=function(){

    return{

        score:this.score,

        wpm:this.typingRaceData.wpm,

        correct:this.correctAnswers,

        wrong:this.wrongAnswers,

        completed:this.typingRaceData.completed

    };

};

/* ==========================================================
   GAME 5 : WHACK A KEY
========================================================== */

GameEngine.whack={

    keys:[

        "A","B","C","D","E","F","G","H","I","J",

        "K","L","M","N","O","P","Q","R","S","T",

        "U","V","W","X","Y","Z"

    ],

    activeKey:null,

    score:0,

    combo:0,

    bestCombo:0,

    lives:5,

    hits:0,

    misses:0,

    speed:1800,

    interval:null

};

GameEngine.whackKey=function(){

    const area=document.getElementById(

        "activityArea"

    );

    area.innerHTML=`

    <div class="game-header">

        <div>

        ❤️ Lives

        <span id="lifeCount">

        5

        </span>

        </div>

        <div>

        ⭐ Score

        <span id="whackScore">

        0

        </span>

        </div>

        <div>

        🔥 Combo

        <span id="comboCount">

        0

        </span>

        </div>

    </div>

    <div

    id="whackBoard"

    class="whack-board">

    </div>

    `;

    this.createWhackBoard();

    this.startWhack();

};

GameEngine.createWhackBoard=function(){

    const board=document.getElementById(

        "whackBoard"

    );

    board.innerHTML="";

    this.whack.keys.forEach(key=>{

        const btn=document.createElement(

            "button"

        );

        btn.className="whack-key";

        btn.innerHTML=key;

        btn.dataset.key=key;

        btn.onclick=()=>{

            this.hitKey(

                key,

                btn

            );

        };

        board.appendChild(btn);

    });

};

GameEngine.startWhack=function(){

    this.spawnWhackKey();

    this.whack.interval=

    setInterval(()=>{

        this.spawnWhackKey();

    },

    this.whack.speed);

};

GameEngine.spawnWhackKey=function(){

    const keys=

    document.querySelectorAll(

        ".whack-key"

    );

    keys.forEach(k=>{

        k.classList.remove(

            "target"

        );

    });

    const random=

    Math.floor(

        Math.random()*keys.length

    );

    keys[random].classList.add(

        "target"

    );

    this.whack.activeKey=

    keys[random].dataset.key;

    speak(

        this.whack.activeKey

    );

};

GameEngine.hitKey=function(key,button){

    if(

        key===

        this.whack.activeKey

    ){

        this.whack.score+=10;

        this.whack.combo++;

        this.whack.hits++;

        if(

            this.whack.combo>

            this.whack.bestCombo

        ){

            this.whack.bestCombo=

            this.whack.combo;

        }

        playSound(

            "correct"

        );

        rewardStudent(

            2,

            "Great!"

        );

        button.classList.add(

            "hit"

        );

        setTimeout(()=>{

            button.classList.remove(

                "hit"

            );

        },300);

    }

    else{

        this.whack.combo=0;

        this.whack.lives--;

        this.whack.misses++;

        playSound(

            "wrong"

        );

        button.classList.add(

            "miss"

        );

        setTimeout(()=>{

            button.classList.remove(

                "miss"

            );

        },300);

    }

    this.updateWhackHUD();

    if(

        this.whack.lives<=0

    ){

        this.finishWhack();

    }

};

GameEngine.updateWhackHUD=function(){

    document.getElementById(

        "lifeCount"

    ).innerHTML=

    this.whack.lives;

    document.getElementById(

        "comboCount"

    ).innerHTML=

    this.whack.combo;

    document.getElementById(

        "whackScore"

    ).innerHTML=

    this.whack.score;

};

GameEngine.finishWhack=function(){

    clearInterval(

        this.whack.interval

    );

    LessonManager.complete();

    rewardStudent(

        30,

        "Keyboard Hero"

    );

    showToast(

        "🎉 Game Complete"

    );

};

GameEngine.setWhackDifficulty=function(level){

    switch(level){

        case "easy":

            this.whack.speed=2000;

            break;

        case "medium":

            this.whack.speed=1400;

            break;

        case "hard":

            this.whack.speed=800;

            break;

    }

};

GameEngine.whackAccuracy=function(){

    const total=

    this.whack.hits+

    this.whack.misses;

    if(total===0){

        return 100;

    }

    return Math.round(

        (

        this.whack.hits/

        total

        )*100

    );

};

GameEngine.getWhackReport=function(){

    return{

        score:

        this.whack.score,

        hits:

        this.whack.hits,

        misses:

        this.whack.misses,

        combo:

        this.whack.bestCombo,

        accuracy:

        this.whackAccuracy()

    };

};

GameEngine.saveWhackScore=function(){

    localStorage.setItem(

        "whackHighScore",

        this.whack.score

    );

};

GameEngine.loadWhackScore=function(){

    return Number(

        localStorage.getItem(

            "whackHighScore"

        )

    )||0;

};