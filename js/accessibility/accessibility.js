/* ==========================================================
   ACCESSIBILITY CONTROLLER
   Autism Learning Hub
========================================================== */

const Accessibility={

    settings:null

};

/* ==========================================================
   INITIALIZE
========================================================== */

Accessibility.init=function(){

    AccessibilityStorage.init();

    this.settings=

    AccessibilityStorage.load();

    AccessibilityStorage.apply();

    AccessibilityStorage.populate();

    AccessibilityStorage.updateScore();

    VoiceManager.init();

    KeyboardManager.init();

    ContrastManager.init();

    this.bindEvents();

};

/* ==========================================================
   SAVE SETTINGS
========================================================== */

Accessibility.save=function(){

    AccessibilityStorage.save(

        this.settings

    );

    AccessibilityStorage.updateScore();

    alert(

        "Accessibility settings saved successfully."

    );

};

/* ==========================================================
   LOAD SETTINGS
========================================================== */

Accessibility.load=function(){

    this.settings=

    AccessibilityStorage.load();

    AccessibilityStorage.apply();

    AccessibilityStorage.populate();

    AccessibilityStorage.updateScore();

};

/* ==========================================================
   RESET SETTINGS
========================================================== */

Accessibility.reset=function(){

    if(

        !confirm(

            "Reset all accessibility settings?"

        )

    ){

        return;

    }

    AccessibilityStorage.reset();

    this.load();

};

/* ==========================================================
   UPDATE SETTING
========================================================== */

Accessibility.update=function(

    key,

    value

){

    this.settings[key]=value;

    AccessibilityStorage.set(

        key,

        value

    );

    AccessibilityStorage.updateScore();

};

/* ==========================================================
   VOICE
========================================================== */

Accessibility.voice=function(

    enabled

){

    this.update(

        "voiceInstructions",

        enabled

    );

    if(enabled){

        VoiceManager.enable();

    }

    else{

        VoiceManager.disable();

    }

};

/* ==========================================================
   KEYBOARD
========================================================== */

Accessibility.keyboard=function(

    enabled

){

    if(enabled){

        KeyboardManager.enable();

    }

    else{

        KeyboardManager.disable();

    }

};

/* ==========================================================
   REFRESH UI
========================================================== */

Accessibility.refresh=function(){

    AccessibilityStorage.apply();

    AccessibilityStorage.populate();

    AccessibilityStorage.updateScore();

};

/* ==========================================================
   EVENTS
========================================================== */

Accessibility.bindEvents=function(){

    document

    .querySelectorAll(

        "input[type='checkbox']"

    )

    .forEach(

        control=>{

            control.addEventListener(

                "change",

                event=>{

                    this.update(

                        event.target.id,

                        event.target.checked

                    );

                }

            );

        }

    );

    document

    .getElementById(

        "fontSize"

    )

    ?.addEventListener(

        "input",

        event=>{

            this.update(

                "fontSize",

                Number(

                    event.target.value

                )

            );

        }

    );

    document

    .getElementById(

        "voiceInstructions"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.voice(

                event.target.checked

            );

        }

    );

    document

    .getElementById(

        "enableKeyboard"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.keyboard(true);

        }

    );

    document

    .getElementById(

        "disableKeyboard"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.keyboard(false);

        }

    );

    document

    .getElementById(

        "saveAccessibility"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.save();

        }

    );

    document

    .getElementById(

        "saveSettings"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.save();

        }

    );

    document

    .getElementById(

        "resetAccessibility"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.reset();

        }

    );

};

/* ==========================================================
   AUTO START
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Accessibility.init();

    }

);