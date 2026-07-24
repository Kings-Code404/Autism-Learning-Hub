/* ==========================================================
   CONTRAST MANAGER
   Autism Learning Hub
========================================================== */

const ContrastManager={

    readingGuide:null

};


/* ==========================================================
   INITIALIZE
========================================================== */

ContrastManager.init=function(){

    this.load();

    this.bindEvents();

};

/* ==========================================================
   LOAD SETTINGS
========================================================== */

ContrastManager.load=function(){

    const settings=

    AccessibilityStorage.load();

    this.toggleClass(

        "high-contrast",

        settings.highContrast

    );

    this.toggleClass(

        "large-text",

        settings.largeText

    );

    this.toggleClass(

        "large-buttons",

        settings.largeButtons

    );

    this.toggleClass(

        "reduce-motion",

        settings.reduceMotion

    );

    this.toggleClass(

        "dyslexia-font",

        settings.dyslexiaFont

    );

    this.toggleClass(

        "focus-visible",

        settings.focusIndicator

    );

    document.body.style.fontSize=

        settings.fontSize+"px";

    if(

        settings.readingGuide

    ){

        this.enableReadingGuide();

    }

};

/* ==========================================================
   TOGGLE CLASS
========================================================== */

ContrastManager.toggleClass=function(

    className,

    enabled

){

    document.body.classList.toggle(

        className,

        enabled

    );

};

/* ==========================================================
   HIGH CONTRAST
========================================================== */

ContrastManager.highContrast=function(

    enabled

){

    this.toggleClass(

        "high-contrast",

        enabled

    );

    AccessibilityStorage.set(

        "highContrast",

        enabled

    );

};

/* ==========================================================
   LARGE TEXT
========================================================== */

ContrastManager.largeText=function(

    enabled

){

    this.toggleClass(

        "large-text",

        enabled

    );

    AccessibilityStorage.set(

        "largeText",

        enabled

    );

};

/* ==========================================================
   LARGE BUTTONS
========================================================== */

ContrastManager.largeButtons=function(

    enabled

){

    this.toggleClass(

        "large-buttons",

        enabled

    );

    AccessibilityStorage.set(

        "largeButtons",

        enabled

    );

};

/* ==========================================================
   DYSLEXIA FONT
========================================================== */

ContrastManager.dyslexiaFont=function(

    enabled

){

    this.toggleClass(

        "dyslexia-font",

        enabled

    );

    AccessibilityStorage.set(

        "dyslexiaFont",

        enabled

    );

};

/* ==========================================================
   REDUCE MOTION
========================================================== */

ContrastManager.reduceMotion=function(

    enabled

){

    this.toggleClass(

        "reduce-motion",

        enabled

    );

    AccessibilityStorage.set(

        "reduceMotion",

        enabled

    );

};

/* ==========================================================
   COLOR BLIND MODE
========================================================== */

ContrastManager.colorBlind=function(enabled){

    this.toggleClass(

        "color-blind",

        enabled

    );

    AccessibilityStorage.set(

        "colorBlind",

        enabled

    );

};  

/* ==========================================================
   READING GUIDE
========================================================== */

ContrastManager.enableReadingGuide=function(){

    if(

        this.readingGuide

    ){

        return;

    }

    this.readingGuide=

    document.createElement(

        "div"

    );

    this.readingGuide.className=

    "reading-guide";

    document.body.appendChild(

        this.readingGuide

    );

    document.addEventListener(

        "mousemove",

        event=>{

            if(

                this.readingGuide

            ){

                this.readingGuide.style.top=

                event.clientY+"px";

            }

        }

    );

};

ContrastManager.disableReadingGuide=function(){

    if(

        this.readingGuide

    ){

        this.readingGuide.remove();

        this.readingGuide=null;

    }

};

ContrastManager.readingGuideToggle=function(enabled){

    if(enabled){

        this.enableReadingGuide();

    }

    else{

        this.disableReadingGuide();

    }

    AccessibilityStorage.set(

        "readingGuide",

        enabled

    );

};

/* ==========================================================
   FOCUS INDICATOR
========================================================== */

ContrastManager.focusIndicator=function(enabled){

    this.toggleClass(

        "focus-visible",

        enabled

    );

    AccessibilityStorage.set(

        "focusIndicator",

        enabled

    );

};

/* ==========================================================
   FONT SIZE
========================================================== */

ContrastManager.fontSize=function(size){

    document.body.style.fontSize=

    size+"px";

    AccessibilityStorage.set(

        "fontSize",

        Number(size)

    );

    const value=

    document.getElementById(

        "fontValue"

    );

    if(value){

        value.textContent=

        size+"px";

    }

};

/* ==========================================================
   RESET
========================================================== */

ContrastManager.reset=function(){

    AccessibilityStorage.reset();

    this.disableReadingGuide();

    AccessibilityStorage.apply();

    AccessibilityStorage.populate();

    AccessibilityStorage.updateScore();

};

/* ==========================================================
   EVENTS
========================================================== */

ContrastManager.bindEvents=function(){

    document.getElementById(

        "highContrast"

    )?.addEventListener(

        "change",

        event=>{

            this.highContrast(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "largeText"

    )?.addEventListener(

        "change",

        event=>{

            this.largeText(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "largeButtons"

    )?.addEventListener(

        "change",

        event=>{

            this.largeButtons(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "colorBlind"

    )?.addEventListener(

        "change",

        event=>{

            this.colorBlind(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "reduceMotion"

    )?.addEventListener(

        "change",

        event=>{

            this.reduceMotion(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "dyslexiaFont"

    )?.addEventListener(

        "change",

        event=>{

            this.dyslexiaFont(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "focusIndicator"

    )?.addEventListener(

        "change",

        event=>{

            this.focusIndicator(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "readingGuide"

    )?.addEventListener(

        "change",

        event=>{

            this.readingGuideToggle(

                event.target.checked

            );

        }

    );

    document.getElementById(

        "fontSize"

    )?.addEventListener(

        "input",

        event=>{

            this.fontSize(

                event.target.value

            );

        }

    );

    document.getElementById(

        "resetAccessibility"

    )?.addEventListener(

        "click",

        ()=>{

            this.reset();

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        ContrastManager.init();

    }

);