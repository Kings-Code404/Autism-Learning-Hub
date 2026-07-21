"use strict";

/* ==========================================================
   PAINT STUDIO CONFIGURATION
   Autism Learning System
========================================================== */

const CONFIG = {

    app:{

        name:"Autism Learning System",

        module:"Paint Studio",

        version:"1.0.0",

        language:"en"

    },

    canvas:{

        width:1200,

        height:700,

        background:"#FFFFFF",

        border:"#E2E8F0"

    },

    brush:{

        defaultSize:20,

        minSize:5,

        maxSize:60,

        defaultColor:"#EF4444"

    },

    colors:[

        "#EF4444",
        "#F97316",
        "#FACC15",
        "#22C55E",
        "#06B6D4",
        "#3B82F6",
        "#8B5CF6",
        "#EC4899",
        "#FFFFFF",
        "#000000"

    ],

    shapes:[

        "circle",
        "square",
        "rectangle",
        "triangle",
        "diamond",
        "oval",
        "pentagon",
        "hexagon",
        "star",
        "heart",
        "cloud"

    ],

    lessons:{

        total:7,

        names:[

            "Erase Shapes",

            "Color Shapes",

            "Draw Shapes",

            "Guided Drawing",

            "Free Drawing",

            "Creative Challenge",

            "Assessment"

        ]

    },

    rewards:{

        lessonStars:5,

        challengeStars:10,

        assessmentStars:20

    },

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

    badges:[

        {

            id:1,

            name:"Beginner Artist",

            stars:10

        },

        {

            id:2,

            name:"Color Expert",

            stars:30

        },

        {

            id:3,

            name:"Shape Master",

            stars:60

        },

        {

            id:4,

            name:"Creative Genius",

            stars:100

        }

    ],

    accessibility:{

        highContrast:true,

        reducedMotion:false,

        largeButtons:true,

        largeText:true,

        voiceInstructions:false

    },

    sounds:{

        enabled:true,

        volume:0.7

    },

    autosave:{

        enabled:true,

        interval:30000

    },

    storage:{

        galleryLimit:200,

        teacherReports:100,

        backupEveryLesson:true

    },

    teacher:{

        reportThreshold:70,

        saveEveryLesson:true

    }

};

function getConfig(path){

    return path

        .split(".")

        .reduce(

            (obj,key)=>obj?.[key],

            CONFIG

        );

}

function setConfig(path,value){

    const keys=path.split(".");

    let obj=CONFIG;

    while(keys.length>1){

        obj=obj[keys.shift()];

    }

    obj[keys[0]]=value;

}

function saveConfig(){

    localStorage.setItem(

        "paintConfig",

        JSON.stringify(CONFIG)

    );

}

function loadConfig(){

    const saved=

    localStorage.getItem(

        "paintConfig"

    );

    if(saved){

        Object.assign(

            CONFIG,

            JSON.parse(saved)

        );

    }

}