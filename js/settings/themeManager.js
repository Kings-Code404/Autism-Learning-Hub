/* ==========================================================
   THEME MANAGER
   Autism Learning Hub
========================================================== */

const ThemeManager={

    settings:null

};

/* ==========================================================
   INITIALIZE
========================================================== */

ThemeManager.init=function(){

    this.settings=

    SettingsStorage.load();

    this.applyTheme();

    this.applyFontSize();

    this.applyAccessibility();

    this.bindEvents();

};

/* ==========================================================
   APPLY THEME
========================================================== */

ThemeManager.applyTheme=function(){

    const theme=

    this.settings.theme;

    document.body.classList.remove(

        "dark-mode"

    );

    if(

        theme==="dark"

    ){

        document.body.classList.add(

            "dark-mode"

        );

    }

    if(

        theme==="system"

    ){

        if(

            window.matchMedia(

                "(prefers-color-scheme: dark)"

            ).matches

        ){

            document.body.classList.add(

                "dark-mode"

            );

        }

    }

};

/* ==========================================================
   FONT SIZE
========================================================== */

ThemeManager.applyFontSize=function(){

    document.body.classList.remove(

        "font-small",

        "font-medium",

        "font-large"

    );

    document.body.classList.add(

        "font-"+

        this.settings.fontSize

    );

};

/* ==========================================================
   ACCESSIBILITY
========================================================== */

ThemeManager.applyAccessibility=function(){

    document.body.classList.toggle(

        "high-contrast",

        this.settings.highContrast

    );

    document.body.classList.toggle(

        "large-buttons",

        this.settings.largeButtons

    );

    document.body.classList.toggle(

        "reduce-motion",

        !this.settings.animations

    );

};

/* ==========================================================
   LANGUAGE
========================================================== */

ThemeManager.applyLanguage=function(){

    document.documentElement.lang=

    this.settings.language;

};

/* ==========================================================
   VOICE SETTINGS
========================================================== */

ThemeManager.applyVoice=function(){

    window.selectedVoice=

    this.settings.voice;

};

/* ==========================================================
   ANIMATION SPEED
========================================================== */

ThemeManager.applyAnimationSpeed=function(){

    const speed=

    this.settings.animationSpeed;

    let duration=".3s";

    if(speed==="slow"){

        duration=".6s";

    }

    if(speed==="fast"){

        duration=".15s";

    }

    document.documentElement.style.setProperty(

        "--animation-speed",

        duration

    );

};

/* ==========================================================
   SAVE SETTINGS
========================================================== */

ThemeManager.save=function(){

    SettingsStorage.save(

        this.settings

    );

};

/* ==========================================================
   REFRESH
========================================================== */

ThemeManager.refresh=function(){

    this.applyTheme();

    this.applyFontSize();

    this.applyAccessibility();

    this.applyLanguage();

    this.applyVoice();

    this.applyAnimationSpeed();

};

/* ==========================================================
   SYSTEM THEME
========================================================== */

ThemeManager.watchSystemTheme=function(){

    const media=

    window.matchMedia(

        "(prefers-color-scheme: dark)"

    );

    media.addEventListener(

        "change",

        ()=>{

            if(

                this.settings.theme===

                "system"

            ){

                this.applyTheme();

            }

        }

    );

};

/* ==========================================================
   UPDATE SETTING
========================================================== */

ThemeManager.update=function(

    key,

    value

){

    this.settings[key]=value;

    this.save();

    this.refresh();

};

/* ==========================================================
   EVENTS
========================================================== */

ThemeManager.bindEvents=function(){

    document

    .getElementById(

        "theme"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.update(

                "theme",

                event.target.value

            );

        }

    );

    document

    .getElementById(

        "fontSize"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.update(

                "fontSize",

                event.target.value

            );

        }

    );

    document

    .getElementById(

        "language"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.update(

                "language",

                event.target.value

            );

        }

    );

    document

    .getElementById(

        "voice"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.update(

                "voice",

                event.target.value

            );

        }

    );

    [
        "soundEffects",
        "backgroundMusic",
        "animations",
        "highContrast",
        "largeButtons",
        "voiceInstructions",
        "keyboardNavigation"
    ].forEach(id=>{

        document

        .getElementById(id)

        ?.addEventListener(

            "change",

            event=>{

                this.update(

                    id,

                    event.target.checked

                );

            }

        );

    });

    document

    .getElementById(

        "animationSpeed"

    )

    ?.addEventListener(

        "change",

        event=>{

            this.update(

                "animationSpeed",

                event.target.value

            );

        }

    );

};

/* ==========================================================
   LOAD FORM
========================================================== */

ThemeManager.loadForm=function(){

    Object.keys(

        this.settings

    ).forEach(key=>{

        const element=

        document.getElementById(

            key

        );

        if(!element){

            return;

        }

        if(

            element.type===

            "checkbox"

        ){

            element.checked=

            this.settings[key];

        }

        else{

            element.value=

            this.settings[key];

        }

    });

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        ThemeManager.init();

        ThemeManager.loadForm();

        ThemeManager.watchSystemTheme();

    }

);