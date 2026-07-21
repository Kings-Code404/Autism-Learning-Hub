"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Mouse Practice Configuration
========================================================== */

const MOUSE_CONFIG = {

    /* ======================================================
       APP INFO
    ====================================================== */

    app:{

        name:"Autism Learning System",

        module:"Mouse Practice",

        version:"1.0.0",

        language:"en"

    },

    /* ======================================================
       CANVAS
    ====================================================== */

    canvas:{

        width:1200,

        height:650,

        background:"#F8FAFC"

    },

    /* ======================================================
       CURSOR SETTINGS
    ====================================================== */

    cursor:{

        largeCursor:true,

        cursorSize:32,

        trail:false,

        highlight:true

    },

    /* ======================================================
       TARGET SETTINGS
    ====================================================== */

    target:{

        defaultSize:110,

        minimumSize:60,

        maximumSize:180,

        animation:true,

        glow:true

    },

    /* ======================================================
       REWARD SETTINGS
    ====================================================== */

    rewards:{

        correct:5,

        perfect:10,

        assessment:25,

        bonus:15

    },

    /* ======================================================
       TIMER
    ====================================================== */

    timer:{

        enabled:true,

        lessonTime:60,

        assessmentTime:300

    },

    /* ======================================================
       ACCESSIBILITY
    ====================================================== */

    accessibility:{

        voiceGuide:false,

        reducedMotion:false,

        highContrast:false,

        largeButtons:true,

        largeText:true,

        calmAnimations:true

    },

    /* ======================================================
       AUDIO
    ====================================================== */

    sound:{

        enabled:true,

        volume:0.8

    },

    /* ======================================================
       STORAGE
    ====================================================== */

    storage:{

        autoSave:true,

        interval:30000

    },

    /* ======================================================
       LESSONS
    ====================================================== */

    lessons:[

        {

            id:1,

            name:"Cursor Movement",

            description:"Move to the target.",

            unlock:0,

            reward:5

        },

        {

            id:2,

            name:"Single Click",

            description:"Click the target.",

            unlock:1,

            reward:5

        },

        {

            id:3,

            name:"Double Click",

            description:"Double click objects.",

            unlock:2,

            reward:8

        },

        {

            id:4,

            name:"Right Click",

            description:"Practice right click.",

            unlock:3,

            reward:8

        },

        {

            id:5,

            name:"Drag and Drop",

            description:"Drag objects correctly.",

            unlock:4,

            reward:10

        },

        {

            id:6,

            name:"Follow the Path",

            description:"Stay inside the path.",

            unlock:5,

            reward:10

        },

        {

            id:7,

            name:"Maze Challenge",

            description:"Reach the finish point.",

            unlock:6,

            reward:12

        },

        {

            id:8,

            name:"Target Practice",

            description:"Click moving targets.",

            unlock:7,

            reward:15

        },

        {

            id:9,

            name:"Desktop Simulation",

            description:"Practice real computer actions.",

            unlock:8,

            reward:20

        },

        {

            id:10,

            name:"Final Assessment",

            description:"Complete all mouse skills.",

            unlock:9,

            reward:30

        }

    ],

    /* ======================================================
       TARGET OBJECTS
    ====================================================== */

    objects:[

        "⭐",

        "🎈",

        "🍎",

        "🌸",

        "☀️",

        "🐟",

        "🐱",

        "💻",

        "📁",

        "🎁",

        "🎯",

        "🚗",

        "🏠",

        "🌈",

        "🍉"

    ],

    /* ======================================================
       BADGES
    ====================================================== */

    badges:[

        {

            id:1,

            name:"Mouse Beginner",

            stars:10

        },

        {

            id:2,

            name:"Click Champion",

            stars:40

        },

        {

            id:3,

            name:"Drag Master",

            stars:80

        },

        {

            id:4,

            name:"Mouse Expert",

            stars:150

        },

        {

            id:5,

            name:"Computer Explorer",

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

        "🌟 Excellent!",

        "🎉 Great Job!",

        "👏 Fantastic!",

        "😊 Amazing!",

        "✨ Wonderful!",

        "🥳 Keep Going!",

        "💙 Well Done!",

        "⭐ Super Work!"

    ],

    /* ======================================================
       TEACHER REPORT
    ====================================================== */

    teacher:{

        saveProgress:true,

        saveAccuracy:true,

        saveTime:true,

        saveMistakes:true,

        saveAttempts:true

    }

};

function getConfig(path){

    return path
        .split(".")
        .reduce((obj,key)=>obj?.[key],MOUSE_CONFIG);

}

function setConfig(path,value){

    const keys=path.split(".");

    let obj=MOUSE_CONFIG;

    while(keys.length>1){

        obj=obj[keys.shift()];

    }

    obj[keys[0]]=value;

}

function saveConfig(){

    localStorage.setItem(

        "mouseConfig",

        JSON.stringify(MOUSE_CONFIG)

    );

}

function loadConfig(){

    const saved=

        localStorage.getItem("mouseConfig");

    if(saved){

        Object.assign(

            MOUSE_CONFIG,

            JSON.parse(saved)

        );

    }

}