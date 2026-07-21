"use strict";

/* ==========================================================
   AUTISM LEARNING HUB
   Listening Module Controller
========================================================== */

const Listening={

    stars:0,

    level:1,

    completed:0,

    currentCategory:null,

    currentCards:[]

};

Listening.init=function(){

    this.bindButtons();

    this.bindPlayer();

    this.updateDashboard();

};

Listening.bindButtons=function(){

    const buttons=

    document.querySelectorAll(

        ".activity-grid button"

    );

    buttons.forEach(button=>{

        button.addEventListener(

            "click",

            ()=>{

                const level=

                button.dataset.level;

                this.openLevel(level);

            }

        );

    });

};

Listening.openLevel=function(level){

    const levels={

        1:"alphabet",

        2:"numbers",

        3:"colors",

        4:"shapes",

        5:"animals",

        6:"fruits",

        7:"vegetables",

        8:"bodyparts",

        9:"emotions",

        10:"computer",

        11:"keyboard",

        12:"mouse",

        13:"nursery",

        14:"piano",

        15:"guess",

        16:"repeat",

        17:"tap",

        18:"arrange",

        19:"daily",

        20:"free"

    };

    const category=levels[level];

    this.currentCategory=category;

    Playlist.open(category);

    this.renderCards();

};

Listening.renderCards=function(){

    const area=

    document.getElementById(

        "activityArea"

    );

    const list=

    Playlist.get();

    this.currentCards=list;

    let html=

    `<div class="sound-grid">`;

    list.forEach((item,index)=>{

        html+=`

        <div

        class="sound-card"

        data-index="${index}">

            <img

            src="${item.image || '../assets/images/icons/sound.png'}"

            alt="${item.text}">

            <h3>

                ${item.text}

            </h3>

            <button

            onclick="Listening.play(${index})">

                ▶ Play

            </button>

        </div>

        `;

    });

    html+=`</div>`;

    area.innerHTML=html;

};

Listening.play=function(index){

    AudioEngine.currentIndex=index;

    Playlist.play();

    const item=

    Playlist.current();

    Playlist.complete(

        item.text

    );

    this.completed++;

    this.stars++;

    AudioEngine.reward(

        "star"

    );

    this.updateDashboard();

};

Listening.updateDashboard=function(){

    document.getElementById(

        "starCount"

    ).textContent=this.stars;

    document.getElementById(

        "todayStars"

    ).textContent=this.stars;

    document.getElementById(

        "currentLevel"

    ).textContent=this.level;

    document.getElementById(

        "completedActivities"

    ).textContent=

    `${this.completed} / 20`;

};

Listening.bindPlayer=function(){

    document.getElementById(

        "playBtn"

    ).onclick=()=>{

        Playlist.play();

    };

    document.getElementById(

        "pauseBtn"

    ).onclick=()=>{

        AudioEngine.pause();

    };

    document.getElementById(

        "nextBtn"

    ).onclick=()=>{

        Playlist.next();

    };

    document.getElementById(

        "previousBtn"

    ).onclick=()=>{

        Playlist.previous();

    };

    document.getElementById(

        "repeatBtn"

    ).onclick=()=>{

        Playlist.repeat();

    };

};

Listening.start=function(){

    this.openLevel(1);

};

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        const btn=

        document.getElementById(

            "startListening"

        );

        if(btn){

            btn.onclick=()=>{

                Listening.start();

            };

        }

    }

);

Listening.statistics=function(){

    return{

        stars:this.stars,

        completed:this.completed,

        level:this.level,

        category:this.currentCategory

    };

};

Listening.reset=function(){

    this.stars=0;

    this.completed=0;

    this.level=1;

    this.currentCategory=null;

    Playlist.reset();

    this.updateDashboard();

};

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Listening.init();

    }

);

/* ==========================================================
   ADVANCED LISTENING ACTIVITIES
========================================================== */

/* ------------------------------
   Guess the Sound
------------------------------ */

Listening.guessTheSound=function(){

    const item=Playlist.random();

    AudioEngine.playItem(item);

    const options=[...Playlist.get()]

    .sort(()=>Math.random()-0.5)

    .slice(0,4);

    if(!options.find(o=>o.text===item.text)){

        options[0]=item;

    }

    this.renderQuiz(item,options);

};

Listening.renderQuiz=function(answer,options){

    const area=document.getElementById(

        "activityArea"

    );

    let html=`

    <div class="quiz-container">

        <h2>

            🎧 Guess the Sound

        </h2>

        <button

        class="play-large"

        onclick="AudioEngine.playItem({

            text:'${answer.text}',

            audio:'${answer.audio}'

        })">

            ▶ Play Sound

        </button>

        <div class="quiz-grid">

    `;

    options.forEach(option=>{

        html+=`

        <button

        onclick="Listening.checkAnswer(

        '${answer.text}',

        '${option.text}')">

            ${option.text}

        </button>

        `;

    });

    html+=`

        </div>

    </div>

    `;

    area.innerHTML=html;

};

Listening.checkAnswer=function(correct,selected){

    if(correct===selected){

        AudioEngine.reward("correct");

        this.stars+=5;

        this.completed++;

        alert("🎉 Correct!");

    }

    else{

        AudioEngine.reward("wrong");

        alert("Try Again");

    }

    this.updateDashboard();

};

Listening.listenAndTap=function(){

    const item=Playlist.random();

    AudioEngine.playItem(item);

    this.renderCards();

};

Listening.repeatAfterMe=function(){

    const item=Playlist.random();

    AudioEngine.speak(item.text);

    if(

        "webkitSpeechRecognition"

        in window

    ){

        const recognition=

        new webkitSpeechRecognition();

        recognition.lang="en-US";

        recognition.start();

        recognition.onresult=(event)=>{

            const spoken=

            event.results[0][0]

            .transcript;

            if(

                spoken

                .toLowerCase()

                ===

                item.text

                .toLowerCase()

            ){

                AudioEngine.reward(

                    "correct"

                );

                this.stars+=5;

            }

            else{

                AudioEngine.reward(

                    "wrong"

                );

            }

            this.updateDashboard();

        };

    }

};

Listening.showPiano=function(){

    const notes=

    SoundDatabase.piano;

    let html=

    `<div class="piano">`;

    notes.forEach(note=>{

        html+=`

        <div

        class="piano-key"

        onclick="AudioEngine.play(

        '${note.audio}')">

            ${note.text}

        </div>

        `;

    });

    html+=`</div>`;

    document.getElementById(

        "activityArea"

    ).innerHTML=html;

};

Listening.dailyChallenge=function(){

    const categories=[

        "alphabet",

        "numbers",

        "colors",

        "animals"

    ];

    const random=

    categories[

        Math.floor(

            Math.random()*

            categories.length

        )

    ];

    Playlist.open(random);

    this.renderCards();

};

Listening.unlockBadge=function(name){

    let badges=

    JSON.parse(

        localStorage.getItem(

            "listeningBadges"

        )

    )||[];

    if(

        !badges.includes(name)

    ){

        badges.push(name);

        localStorage.setItem(

            "listeningBadges",

            JSON.stringify(badges)

        );

        AudioEngine.reward(

            "success"

        );

    }

};

Listening.save=function(){

    const data={

        stars:this.stars,

        level:this.level,

        completed:this.completed

    };

    localStorage.setItem(

        "listeningProgress",

        JSON.stringify(data)

    );

};

Listening.load=function(){

    const data=

    JSON.parse(

        localStorage.getItem(

            "listeningProgress"

        )

    );

    if(!data){

        return;

    }

    this.stars=data.stars;

    this.level=data.level;

    this.completed=data.completed;

};

Listening.confetti=function(){

    if(typeof confetti==="function"){

        confetti({

            particleCount:120,

            spread:90,

            origin:{

                y:.6

            }

        });

    }

};

Listening.report=function(){

    return{

        module:"Listening",

        stars:this.stars,

        completed:this.completed,

        level:this.level,

        category:this.currentCategory,

        progress:

        Playlist.progress()

    };

};

Listening.finish=function(){

    this.completed++;

    this.stars+=10;

    AudioEngine.reward(

        "clap"

    );

    this.confetti();

    this.save();

    this.updateDashboard();

};

document.addEventListener(

    "keydown",

    (e)=>{

        switch(e.key){

            case " ":

                e.preventDefault();

                Playlist.play();

                break;

            case "ArrowRight":

                Playlist.next();

                break;

            case "ArrowLeft":

                Playlist.previous();

                break;

            case "r":

                Playlist.repeat();

                break;

        }

    }

);

/* ==========================================================
   LEVEL 15
   GUESS THE SOUND
========================================================== */

Listening.guessSound={

    score:0,

    question:1,

    totalQuestions:10,

    currentAnswer:null,

    options:[]

};

Listening.startGuessSound=function(){

    this.guessSound.score=0;

    this.guessSound.question=1;

    this.nextGuessQuestion();

};

Listening.nextGuessQuestion=function(){

    const area=document.getElementById(

        "activityArea"

    );

    const categories=[

        "animals",

        "colors",

        "fruits",

        "bodyparts"

    ];

    const category=

    categories[

        Math.floor(

            Math.random()*

            categories.length

        )

    ];

    const list=

    SoundDatabase[category];

    const answer=

    list[

        Math.floor(

            Math.random()*

            list.length

        )

    ];

    this.guessSound.currentAnswer=

    answer;

    let options=[

        answer

    ];

    while(options.length<4){

        const item=

        list[

            Math.floor(

                Math.random()*

                list.length

            )

        ];

        if(

            !options.includes(item)

        ){

            options.push(item);

        }

    }

    options.sort(

        ()=>Math.random()-.5

    );

    this.guessSound.options=

    options;

    let html=`

    <div class="guess-game">

        <h2>

        Question

        ${this.guessSound.question}

        /

        ${this.guessSound.totalQuestions}

        </h2>

        <button

        class="play-large"

        onclick="AudioEngine.playItem(

        Listening.guessSound.currentAnswer

        )">

        ▶ Play Sound

        </button>

        <div class="quiz-grid">

    `;

    options.forEach(option=>{

        html+=`

        <button

        class="quiz-btn"

        onclick="Listening.selectGuess(

        '${option.text}'

        )">

        ${option.text}

        </button>

        `;

    });

    html+=`

        </div>

        <div>

        ⭐ Score:

        <span id="guessScore">

        ${this.guessSound.score}

        </span>

        </div>

    </div>

    `;

    area.innerHTML=html;

};

Listening.selectGuess=function(answer){

    if(

        answer===

        this.guessSound.currentAnswer.text

    ){

        this.guessSound.score++;

        AudioEngine.reward(

            "correct"

        );

        this.stars+=2;

    }

    else{

        AudioEngine.reward(

            "wrong"

        );

    }

    this.guessSound.question++;

    if(

        this.guessSound.question>

        this.guessSound.totalQuestions

    ){

        this.finishGuess();

        return;

    }

    setTimeout(()=>{

        this.nextGuessQuestion();

    },800);

};

Listening.finishGuess=function(){

    const area=document.getElementById(

        "activityArea"

    );

    const percent=Math.round(

        (

        this.guessSound.score/

        this.guessSound.totalQuestions

        )*100

    );

    if(percent>=80){

        this.unlockBadge(

            "Sound Master"

        );

    }

    area.innerHTML=`

    <div class="result-card">

        <h2>

        🎉 Great Job!

        </h2>

        <h3>

        Score

        ${this.guessSound.score}

        /

        ${this.guessSound.totalQuestions}

        </h3>

        <h3>

        Accuracy

        ${percent}%

        </h3>

        <button

        onclick="Listening.startGuessSound()">

        Play Again

        </button>

    </div>

    `;

    this.save();

};

/* ==========================================================
   LEVEL 16
   REPEAT AFTER ME
========================================================== */

Listening.repeatGame={

    score:0,

    attempts:0,

    maxAttempts:10,

    currentWord:null,

    recognition:null,

    listening:false

};Listening.startRepeatGame=function(){

    this.repeatGame.score=0;

    this.repeatGame.attempts=0;

    this.nextRepeatWord();

};

Listening.nextRepeatWord=function(){

    const categories=[

        "alphabet",

        "animals",

        "colors",

        "fruits"

    ];

    const category=

    categories[

        Math.floor(

            Math.random()*categories.length

        )

    ];

    const list=SoundDatabase[category];

    const item=

    list[

        Math.floor(

            Math.random()*list.length

        )

    ];

    this.repeatGame.currentWord=item;

    this.renderRepeatGame();

};

Listening.renderRepeatGame=function(){

    const item=this.repeatGame.currentWord;

    const area=document.getElementById(

        "activityArea"

    );

    area.innerHTML=`

    <div class="repeat-container">

        <h2>

            🎤 Repeat After Me

        </h2>

        <img

        src="${item.image ||

        '../assets/images/icons/mic.png'}"

        class="repeat-image">

        <h1>

            ${item.text}

        </h1>

        <button

        class="play-large"

        onclick="AudioEngine.playItem(

        Listening.repeatGame.currentWord

        )">

        🔊 Listen

        </button>

        <button

        class="record-btn"

        onclick="Listening.startRecording()">

        🎙 Speak

        </button>

        <div

        id="speechResult"

        class="speech-result">

        Waiting...

        </div>

    </div>

    `;

};

Listening.startRecording=function(){

    if(

        !("webkitSpeechRecognition"

        in window)

    ){

        alert(

            "Speech Recognition is not supported."

        );

        return;

    }

    const recognition=

    new webkitSpeechRecognition();

    this.repeatGame.recognition=

    recognition;

    recognition.lang="en-US";

    recognition.interimResults=false;

    recognition.maxAlternatives=1;

    recognition.start();

    this.repeatGame.listening=true;

    recognition.onresult=(event)=>{

        const spoken=

        event.results[0][0]

        .transcript.trim();

        this.evaluateSpeech(spoken);

    };

    recognition.onerror=()=>{

        this.repeatGame.listening=false;

    };

    recognition.onend=()=>{

        this.repeatGame.listening=false;

    };

};

Listening.evaluateSpeech=function(spoken){

    const expected=

    this.repeatGame.currentWord.text

    .toLowerCase();

    spoken=spoken.toLowerCase();

    const result=

    document.getElementById(

        "speechResult"

    );

    if(spoken===expected){

        result.innerHTML=

        "✅ Excellent!";

        result.style.color="green";

        this.repeatGame.score++;

        this.stars+=5;

        AudioEngine.reward(

            "correct"

        );

    }

    else{

        result.innerHTML=

        "❌ You said: "+spoken;

        result.style.color="red";

        AudioEngine.reward(

            "wrong"

        );

    }

    this.repeatGame.attempts++;

    this.updateDashboard();

    setTimeout(()=>{

        if(

            this.repeatGame.attempts>=

            this.repeatGame.maxAttempts

        ){

            this.finishRepeatGame();

        }

        else{

            this.nextRepeatWord();

        }

    },2000);

};

Listening.finishRepeatGame=function(){

    const percent=Math.round(

        (

        this.repeatGame.score/

        this.repeatGame.maxAttempts

        )*100

    );

    if(percent>=80){

        this.unlockBadge(

            "Excellent Speaker"

        );

    }

    document.getElementById(

        "activityArea"

    ).innerHTML=`

    <div class="result-card">

        <h2>

        🎉 Activity Complete

        </h2>

        <h3>

        Score

        ${this.repeatGame.score}

        /

        ${this.repeatGame.maxAttempts}

        </h3>

        <h3>

        Accuracy

        ${percent}%

        </h3>

        <button

        onclick="Listening.startRepeatGame()">

        Play Again

        </button>

    </div>

    `;

    this.save();

};

/* ==========================================================
   LEVEL 17
   LISTEN & TAP
========================================================== */

Listening.tapGame={

    score:0,

    round:1,

    totalRounds:10,

    answer:null,

    category:"animals"

};

Listening.startTapGame=function(){

    this.tapGame.score=0;

    this.tapGame.round=1;

    this.nextTapRound();

};

Listening.nextTapRound=function(){

    const categories=[

        "animals",

        "fruits",

        "colors",

        "shapes"

    ];

    this.tapGame.category=

    categories[

        Math.floor(

            Math.random()*categories.length

        )

    ];

    const list=

    SoundDatabase[

        this.tapGame.category

    ];

    const answer=

    list[

        Math.floor(

            Math.random()*list.length

        )

    ];

    this.tapGame.answer=answer;

    let cards=[answer];

    while(cards.length<6){

        const item=

        list[

            Math.floor(

                Math.random()*list.length

            )

        ];

        if(!cards.includes(item)){

            cards.push(item);

        }

    }

    cards.sort(()=>Math.random()-0.5);

    this.renderTapGame(cards);

};

Listening.renderTapGame=function(cards){

    const area=

    document.getElementById(

        "activityArea"

    );

    let html=`

    <div class="tap-game">

        <h2>

            🎧 Listen and Tap

        </h2>

        <button

        class="play-large"

        onclick="AudioEngine.playItem(

        Listening.tapGame.answer

        )">

        ▶ Play Sound

        </button>

        <div class="tap-grid">

    `;

    cards.forEach(card=>{

        html+=`

        <div

        class="tap-card"

        onclick="Listening.tapAnswer(

        '${card.text}'

        )">

            <img

            src="${card.image ||

            '../assets/images/icons/sound.png'}">

            <h3>

                ${card.text}

            </h3>

        </div>

        `;

    });

    html+=`

        </div>

    </div>

    `;

    area.innerHTML=html;

};

Listening.tapAnswer=function(answer){

    if(

        answer===

        this.tapGame.answer.text

    ){

        this.tapGame.score++;

        this.stars+=3;

        AudioEngine.reward(

            "correct"

        );

    }

    else{

        AudioEngine.reward(

            "wrong"

        );

    }

    this.updateDashboard();

    this.tapGame.round++;

    if(

        this.tapGame.round>

        this.tapGame.totalRounds

    ){

        this.finishTapGame();

    }

    else{

        setTimeout(()=>{

            this.nextTapRound();

        },800);

    }

};

Listening.finishTapGame=function(){

    const percent=Math.round(

        (

        this.tapGame.score/

        this.tapGame.totalRounds

        )*100

    );

    if(percent>=80){

        this.unlockBadge(

            "Good Listener"

        );

    }

    document.getElementById(

        "activityArea"

    ).innerHTML=`

    <div class="result-card">

        <h2>

            🎉 Activity Completed

        </h2>

        <h3>

            Score

            ${this.tapGame.score}

            /

            ${this.tapGame.totalRounds}

        </h3>

        <h3>

            Accuracy

            ${percent}%

        </h3>

        <button

        onclick="Listening.startTapGame()">

            Play Again

        </button>

    </div>

    `;

    this.save();

};

/* ==========================================================
   LEVEL 18
   LISTEN & ARRANGE
========================================================== */

Listening.arrangeGame={

    score:0,

    round:1,

    totalRounds:5,

    sequence:[],

    selected:[]

};

Listening.startArrangeGame=function(){

    this.arrangeGame.score=0;

    this.arrangeGame.round=1;

    this.nextArrangeRound();

};

Listening.nextArrangeRound=function(){

    const list=[...SoundDatabase.fruits];

    list.sort(()=>Math.random()-0.5);

    this.arrangeGame.sequence=list.slice(0,3);

    this.arrangeGame.selected=[];

    this.renderArrangeGame();

};  

Listening.renderArrangeGame=function(){

    const area=document.getElementById("activityArea");

    let shuffled=[...this.arrangeGame.sequence];

    shuffled.sort(()=>Math.random()-0.5);

    let html=`

    <div class="arrange-game">

        <h2>🎧 Listen and Arrange</h2>

        <p>
            Listen carefully and tap the items in the same order.
        </p>

        <button
            class="play-large"
            onclick="Listening.playSequence()">

            ▶ Play Sequence

        </button>

        <div class="arrange-grid">

    `;

    shuffled.forEach(item=>{

        html+=`

        <div
            class="arrange-card"
            onclick="Listening.selectArrange('${item.text}')">

            <img
                src="${item.image}">

            <h3>${item.text}</h3>

        </div>

        `;

    });

    html+=`

        </div>

        <div id="selectedSequence"
            class="selected-sequence">

        </div>

    </div>

    `;

    area.innerHTML=html;

};

Listening.playSequence=function(){

    let index=0;

    const items=this.arrangeGame.sequence;

    const timer=setInterval(()=>{

        AudioEngine.playItem(items[index]);

        index++;

        if(index>=items.length){

            clearInterval(timer);

        }

    },1500);

};

Listening.selectArrange=function(text){

    this.arrangeGame.selected.push(text);

    this.updateArrangeView();

    if(

        this.arrangeGame.selected.length===

        this.arrangeGame.sequence.length

    ){

        this.checkArrange();

    }

};

Listening.updateArrangeView=function(){

    document.getElementById(

        "selectedSequence"

    ).innerHTML=

    this.arrangeGame.selected.join(" ➜ ");

};

Listening.checkArrange=function(){

    const expected=

    this.arrangeGame.sequence

    .map(item=>item.text)

    .join(",");

    const selected=

    this.arrangeGame.selected

    .join(",");

    if(expected===selected){

        this.arrangeGame.score++;

        this.stars+=5;

        AudioEngine.reward("correct");

    }

    else{

        AudioEngine.reward("wrong");

    }

    this.updateDashboard();

    this.arrangeGame.round++;

    if(

        this.arrangeGame.round>

        this.arrangeGame.totalRounds

    ){

        this.finishArrangeGame();

    }

    else{

        setTimeout(()=>{

            this.nextArrangeRound();

        },1200);

    }

};

Listening.finishArrangeGame=function(){

    const percent=Math.round(

        (

        this.arrangeGame.score/

        this.arrangeGame.totalRounds

        )*100

    );

    if(percent>=80){

        this.unlockBadge(

            "Memory Champion"

        );

    }

    document.getElementById(

        "activityArea"

    ).innerHTML=`

    <div class="result-card">

        <h2>

            🎉 Fantastic!

        </h2>

        <h3>

            Score

            ${this.arrangeGame.score}

            /

            ${this.arrangeGame.totalRounds}

        </h3>

        <h3>

            Accuracy

            ${percent}%

        </h3>

        <button
            onclick="Listening.startArrangeGame()">

            Play Again

        </button>

    </div>

    `;

    this.save();

};

/* ==========================================================
   LEVEL 19
   DAILY LISTENING CHALLENGE
========================================================== */

Listening.dailyChallenge={

    score:0,

    completed:false,

    streak:0,

    today:null,

    category:null,

    question:null

};

Listening.startDailyChallenge=function(){

    const today=new Date().toDateString();

    const saved=JSON.parse(

        localStorage.getItem(

            "dailyChallenge"

        )

    );

    if(saved && saved.date===today){

        this.dailyChallenge=saved;

    }

    else{

        this.createDailyChallenge();

    }

    this.renderDailyChallenge();

};

Listening.createDailyChallenge=function(){

    const categories=[

        "animals",

        "fruits",

        "colors",

        "shapes",

        "alphabet"

    ];

    const category=

    categories[

        Math.floor(

            Math.random()*categories.length

        )

    ];

    const list=SoundDatabase[category];

    const question=

    list[

        Math.floor(

            Math.random()*list.length

        )

    ];

    this.dailyChallenge={

        date:new Date().toDateString(),

        score:0,

        completed:false,

        streak:this.dailyChallenge.streak||0,

        category:category,

        question:question

    };

    localStorage.setItem(

        "dailyChallenge",

        JSON.stringify(

            this.dailyChallenge

        )

    );

};

Listening.renderDailyChallenge=function(){

    const area=document.getElementById(

        "activityArea"

    );

    area.innerHTML=`

    <div class="daily-card">

        <h2>

            🌟 Daily Listening Challenge

        </h2>

        <p>

            Listen carefully and choose the correct answer.

        </p>

        <button

            class="play-large"

            onclick="AudioEngine.playItem(

            Listening.dailyChallenge.question

            )">

            ▶ Play Sound

        </button>

        <div id="dailyOptions">

        </div>

    </div>

    `;

    this.renderDailyOptions();

};

Listening.renderDailyOptions=function(){

    const question=

    this.dailyChallenge.question;

    const list=[

        ...SoundDatabase[

            this.dailyChallenge.category

        ]

    ];

    list.sort(()=>Math.random()-0.5);

    let options=list.slice(0,4);

    if(!options.includes(question)){

        options[0]=question;

    }

    options.sort(()=>Math.random()-0.5);

    const box=document.getElementById(

        "dailyOptions"

    );

    let html="";

    options.forEach(item=>{

        html+=`

        <button

            class="quiz-btn"

            onclick="Listening.checkDaily(

            '${item.text}')">

            ${item.text}

        </button>

        `;

    });

    box.innerHTML=html;

};

Listening.checkDaily=function(answer){

    if(this.dailyChallenge.completed){

        return;

    }

    if(

        answer===

        this.dailyChallenge.question.text

    ){

        this.dailyChallenge.completed=true;

        this.dailyChallenge.score=100;

        this.dailyChallenge.streak++;

        this.stars+=20;

        AudioEngine.reward("success");

        this.unlockBadge(

            "Daily Learner"

        );

        this.confetti();

    }

    else{

        AudioEngine.reward("wrong");

    }

    localStorage.setItem(

        "dailyChallenge",

        JSON.stringify(

            this.dailyChallenge

        )

    );

    this.updateDashboard();

    this.showDailyResult();

};

Listening.showDailyResult=function(){

    document.getElementById(

        "activityArea"

    ).innerHTML=`

    <div class="result-card">

        <h2>

            🎉 Challenge Completed

        </h2>

        <h3>

            🔥 Streak

            ${this.dailyChallenge.streak}

            Days

        </h3>

        <h3>

            ⭐ Bonus

            +20 Stars

        </h3>

        <p>

            Come back tomorrow for a new challenge.

        </p>

    </div>

    `;

};

/* ==========================================================
   LEVEL 20
   FREE EXPLORATION
========================================================== */

Listening.freeExplore={

    category:"alphabet",

    favorites:[],

    recent:[],

    search:""

};

Listening.startFreeExplore=function(){

    const saved=localStorage.getItem(

        "listeningFavorites"

    );

    if(saved){

        this.freeExplore.favorites=

        JSON.parse(saved);

    }

    this.renderExplorer("alphabet");

};

Listening.renderExplorer=function(category){

    this.freeExplore.category=category;

    const list=SoundDatabase[category];

    const area=document.getElementById(

        "activityArea"

    );

    let html=`

    <div class="explorer">

        <h2>🎧 Free Exploration</h2>

        <div class="explorer-toolbar">

            <select
                onchange="Listening.renderExplorer(this.value)">

                <option value="alphabet">Alphabet</option>
                <option value="numbers">Numbers</option>
                <option value="colors">Colors</option>
                <option value="shapes">Shapes</option>
                <option value="animals">Animals</option>
                <option value="fruits">Fruits</option>
                <option value="vegetables">Vegetables</option>
                <option value="bodyparts">Body Parts</option>
                <option value="computer">Computer</option>

            </select>

            <input

                id="exploreSearch"

                type="text"

                placeholder="Search..."

                onkeyup="Listening.searchExplorer()">

        </div>

        <div

            id="explorerGrid"

            class="sound-grid">

        </div>

    </div>

    `;

    area.innerHTML=html;

    this.showExplorerCards(list);

};

Listening.showExplorerCards=function(list){

    const grid=document.getElementById(

        "explorerGrid"

    );

    let html="";

    list.forEach(item=>{

        html+=`

        <div class="sound-card">

            <img

                src="${item.image ||

                '../assets/images/icons/sound.png'}">

            <h3>${item.text}</h3>

            <button

                onclick="Listening.playExplorer(

                '${item.text}')">

                ▶ Play

            </button>

            <button

                onclick="Listening.addFavorite(

                '${item.text}')">

                ❤️

            </button>

        </div>

        `;

    });

    grid.innerHTML=html;

};

Listening.playExplorer=function(text){

    const list=

    SoundDatabase[

        this.freeExplore.category

    ];

    const item=

    list.find(

        x=>x.text===text

    );

    if(!item){

        return;

    }

    AudioEngine.playItem(item);

    this.addRecent(item);

};

Listening.searchExplorer=function(){

    const keyword=

    document.getElementById(

        "exploreSearch"

    ).value

    .toLowerCase();

    const list=

    SoundDatabase[

        this.freeExplore.category

    ].filter(item=>

        item.text

        .toLowerCase()

        .includes(keyword)

    );

    this.showExplorerCards(list);

};

Listening.addFavorite=function(text){

    if(

        !this.freeExplore.favorites

        .includes(text)

    ){

        this.freeExplore.favorites

        .push(text);

    }

    localStorage.setItem(

        "listeningFavorites",

        JSON.stringify(

            this.freeExplore.favorites

        )

    );

    AudioEngine.reward("star");

};

Listening.addRecent=function(item){

    this.freeExplore.recent.unshift(item);

    if(

        this.freeExplore.recent.length>10

    ){

        this.freeExplore.recent.pop();

    }

};  

Listening.showFavorites=function(){

    const favorites=

    this.freeExplore.favorites;

    const list=

    SoundDatabase[

        this.freeExplore.category

    ].filter(item=>

        favorites.includes(item.text)

    );

    this.showExplorerCards(list);

};

Listening.showRecent=function(){

    this.showExplorerCards(

        this.freeExplore.recent

    );

};

Listening.resetExplorer=function(){

    this.freeExplore.favorites=[];

    this.freeExplore.recent=[];

    localStorage.removeItem(

        "listeningFavorites"

    );

    this.renderExplorer(

        "alphabet"

    );

};