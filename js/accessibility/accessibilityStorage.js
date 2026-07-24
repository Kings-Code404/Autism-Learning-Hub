/* ==========================================================
   ACCESSIBILITY STORAGE
   Autism Learning Hub
========================================================== */

const AccessibilityStorage={

    key:"accessibilitySettings",

    defaults:{

        largeText:false,

        largeButtons:false,

        highContrast:false,

        colorBlind:false,

        reduceMotion:false,

        voiceInstructions:false,

        focusIndicator:false,

        dyslexiaFont:false,

        readingGuide:false,

        fontSize:18

    }

};

/* ==========================================================
   INITIALIZE
========================================================== */

AccessibilityStorage.init=function(){

    if(

        !localStorage.getItem(

            this.key

        )

    ){

        this.save(

            this.defaults

        );

    }

};

/* ==========================================================
   SAVE SETTINGS
========================================================== */

AccessibilityStorage.save=function(settings){

    localStorage.setItem(

        this.key,

        JSON.stringify(

            settings

        )

    );

};

/* ==========================================================
   LOAD SETTINGS
========================================================== */

AccessibilityStorage.load=function(){

    const data=

    localStorage.getItem(

        this.key

    );

    return data

    ?

    JSON.parse(

        data

    )

    :

    {

        ...this.defaults

    };

};  

/* ==========================================================
   GET SETTING
========================================================== */

AccessibilityStorage.get=function(name){

    return this.load()[name];

};

/* ==========================================================
   UPDATE SETTING
========================================================== */

AccessibilityStorage.set=function(

    name,

    value

){

    const settings=

    this.load();

    settings[name]=value;

    this.save(

        settings

    );

};

/* ==========================================================
   RESET SETTINGS
========================================================== */

AccessibilityStorage.reset=function(){

    this.save(

        {

            ...this.defaults

        }

    );

};

/* ==========================================================
   HAS SETTINGS
========================================================== */

AccessibilityStorage.exists=function(){

    return localStorage.getItem(

        this.key

    )!==null;

};

/* ==========================================================
   APPLY SETTINGS
========================================================== */

AccessibilityStorage.apply=function(){

    const settings=

    this.load();

    document.body.classList.toggle(

        "large-text",

        settings.largeText

    );

    document.body.classList.toggle(

        "large-buttons",

        settings.largeButtons

    );

    document.body.classList.toggle(

        "high-contrast",

        settings.highContrast

    );

    document.body.classList.toggle(

        "reduce-motion",

        settings.reduceMotion

    );

    document.body.classList.toggle(

        "dyslexia-font",

        settings.dyslexiaFont

    );

    document.body.classList.toggle(

        "focus-visible",

        settings.focusIndicator

    );

    document.body.style.fontSize=

        settings.fontSize+"px";

};

/* ==========================================================
   LOAD UI
========================================================== */

AccessibilityStorage.populate=function(){

    const settings=

    this.load();

    const controls={

        largeText:

        "largeText",

        largeButtons:

        "largeButtons",

        highContrast:

        "highContrast",

        colorBlind:

        "colorBlind",

        reduceMotion:

        "reduceMotion",

        voiceInstructions:

        "voiceInstructions",

        focusIndicator:

        "focusIndicator",

        dyslexiaFont:

        "dyslexiaFont",

        readingGuide:

        "readingGuide"

    };

    Object.entries(

        controls

    ).forEach(

        ([key,id])=>{

            const element=

            document.getElementById(id);

            if(element){

                element.checked=

                settings[key];

            }

        }

    );

    const slider=

    document.getElementById(

        "fontSize"

    );

    const value=

    document.getElementById(

        "fontValue"

    );

    if(slider){

        slider.value=

        settings.fontSize;

    }

    if(value){

        value.textContent=

        settings.fontSize+"px";

    }

};

/* ==========================================================
   CLEAR STORAGE
========================================================== */

AccessibilityStorage.clear=function(){

    localStorage.removeItem(

        this.key

    );

};

/* ==========================================================
   ACCESSIBILITY SCORE
========================================================== */

AccessibilityStorage.score=function(){

    const settings=

    this.load();

    let enabled=0;

    Object.keys(

        settings

    ).forEach(key=>{

        if(

            typeof settings[key]

            ==="boolean"

            &&

            settings[key]

        ){

            enabled++;

        }

    });

    return Math.round(

        (

            enabled/9

        )*100

    );

};

/* ==========================================================
   UPDATE SCORE
========================================================== */

AccessibilityStorage.updateScore=function(){

    const score=

    document.getElementById(

        "accessibilityScore"

    );

    if(score){

        score.textContent=

        this.score()+"%";

    }

};

/* ==========================================================
   SAVE AND APPLY
========================================================== */

AccessibilityStorage.saveAndApply=function(settings){

    this.save(

        settings

    );

    this.apply();

    this.populate();

    this.updateScore();

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        AccessibilityStorage.init();

        AccessibilityStorage.apply();

        AccessibilityStorage.populate();

        AccessibilityStorage.updateScore();

    }

);