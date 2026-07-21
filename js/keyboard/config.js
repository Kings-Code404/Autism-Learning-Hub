"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Keyboard Learning Configuration
========================================================== */

const KEYBOARD_CONFIG = {

    /* ======================================================
       APP INFORMATION
    ====================================================== */

    app:{

        name:"Autism Learning System",

        module:"Keyboard Learning",

        version:"1.0.0",

        language:"en"

    },

    /* ======================================================
       ACCESSIBILITY
    ====================================================== */

    accessibility:{

        largeKeys:true,

        largeText:true,

        highContrast:false,

        calmAnimations:true,

        voiceGuide:true,

        soundEffects:true,

        slowMode:true,

        repeatInstructions:true

    },

    /* ======================================================
       KEYBOARD LAYOUT
    ====================================================== */

    keyboard:{

        layout:"QWERTY",

        keyWidth:65,

        keyHeight:65,

        spacing:10,

        highlightColor:"#4F46E5"

    },

    /* ======================================================
       LESSONS
    ====================================================== */

    lessons:[

        {
            id:1,
            name:"Know the Keyboard",
            description:"Learn keyboard parts.",
            unlock:0,
            reward:5
        },

        {
            id:2,
            name:"Find the Key",
            description:"Find highlighted keys.",
            unlock:1,
            reward:5
        },

        {
            id:3,
            name:"Number Keys",
            description:"Practice number keys.",
            unlock:2,
            reward:8
        },

        {
            id:4,
            name:"Special Keys",
            description:"Learn Enter, Space and more.",
            unlock:3,
            reward:8
        },

        {
            id:5,
            name:"Arrow Keys",
            description:"Move using arrow keys.",
            unlock:4,
            reward:10
        },

        {
            id:6,
            name:"Type Letters",
            description:"Practice alphabet typing.",
            unlock:5,
            reward:12
        },

        {
            id:7,
            name:"Type Words",
            description:"Type simple words.",
            unlock:6,
            reward:15
        },

        {
            id:8,
            name:"Type Sentences",
            description:"Type complete sentences.",
            unlock:7,
            reward:18
        },

        {
            id:9,
            name:"Typing Game",
            description:"Fun keyboard games.",
            unlock:8,
            reward:20
        },

        {
            id:10,
            name:"Final Assessment",
            description:"Complete keyboard evaluation.",
            unlock:9,
            reward:30
        }

    ],

    /* ======================================================
       LETTERS
    ====================================================== */

    alphabet:[

        "A","B","C","D","E","F","G","H","I","J",

        "K","L","M","N","O","P","Q","R","S","T",

        "U","V","W","X","Y","Z"

    ],

    /* ======================================================
       NUMBERS
    ====================================================== */

    numbers:[

        "1","2","3","4","5",

        "6","7","8","9","0"

    ],

    /* ======================================================
       SPECIAL KEYS
    ====================================================== */

    specialKeys:[

        "Enter",

        "Space",

        "Backspace",

        "Shift",

        "Ctrl",

        "Alt",

        "CapsLock",

        "Tab",

        "Esc",

        "Delete"

    ],

    /* ======================================================
       ARROW KEYS
    ====================================================== */

    arrows:[

        "ArrowUp",

        "ArrowDown",

        "ArrowLeft",

        "ArrowRight"

    ],

    /* ======================================================
       PRACTICE WORDS
    ====================================================== */

    words:[

        "CAT",

        "DOG",

        "BALL",

        "BOOK",

        "APPLE",

        "MOUSE",

        "KEYBOARD",

        "FLOWER",

        "HOME",

        "COMPUTER"

    ],

    /* ======================================================
       PRACTICE SENTENCES
    ====================================================== */

    sentences:[

        "My name is Ali.",

        "I like computers.",

        "This is a keyboard.",

        "I can type words.",

        "Learning is fun."

    ],

    /* ======================================================
       TYPING GAME LETTERS
    ====================================================== */

    gameLetters:[

        "A","B","C","D","E",

        "F","G","H","I","J",

        "K","L","M","N","O",

        "P","Q","R","S","T",

        "U","V","W","X","Y","Z"

    ],

    /* ======================================================
       REWARDS
    ====================================================== */

    rewards:{

        correctKey:1,

        lessonComplete:10,

        assessment:25,

        perfectBonus:15

    },

    /* ======================================================
       BADGES
    ====================================================== */

    badges:[

        {

            id:1,

            name:"Keyboard Beginner",

            stars:10

        },

        {

            id:2,

            name:"Letter Master",

            stars:40

        },

        {

            id:3,

            name:"Typing Star",

            stars:80

        },

        {

            id:4,

            name:"Keyboard Expert",

            stars:150

        },

        {

            id:5,

            name:"Computer Champion",

            stars:250

        }

    ],

    /* ======================================================
       LEVEL SYSTEM
    ====================================================== */

    levels:[

        0,

        100,

        250,

        450,

        700,

        1000,

        1400,

        1900,

        2500,

        3200

    ],

    /* ======================================================
       PRAISE MESSAGES
    ====================================================== */

    praise:[

        "Excellent!",

        "Amazing!",

        "Fantastic!",

        "Great Job!",

        "Wonderful!",

        "Keep Going!",

        "Well Done!",

        "Super!"

    ],

    /* ======================================================
       TEACHER REPORT
    ====================================================== */

    teacher:{

        saveSpeed:true,

        saveAccuracy:true,

        saveMistakes:true,

        saveReactionTime:true,

        saveCompletedLessons:true

    }

};

function getKeyboardConfig(path){

    return path

        .split(".")

        .reduce(

            (obj,key)=>obj?.[key],

            KEYBOARD_CONFIG

        );

}

function setKeyboardConfig(path,value){

    const keys=path.split(".");

    let obj=KEYBOARD_CONFIG;

    while(keys.length>1){

        obj=obj[keys.shift()];

    }

    obj[keys[0]]=value;

}

function saveKeyboardConfig(){

    localStorage.setItem(

        "keyboardConfig",

        JSON.stringify(KEYBOARD_CONFIG)

    );

}

function loadKeyboardConfig(){

    const saved=

        localStorage.getItem(

            "keyboardConfig"

        );

    if(saved){

        Object.assign(

            KEYBOARD_CONFIG,

            JSON.parse(saved)

        );

    }

}