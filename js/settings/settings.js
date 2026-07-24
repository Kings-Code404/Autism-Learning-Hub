/* ==========================================================
   SETTINGS CONTROLLER
   Autism Learning Hub
========================================================== */

const Settings={

    initialized:false

};

/* ==========================================================
   INITIALIZE
========================================================== */

Settings.init=function(){

    if(this.initialized){

        return;

    }

    this.initialized=true;

    ThemeManager.init();

    ThemeManager.loadForm();

    this.bindEvents();

};

/* ==========================================================
   SAVE SETTINGS
========================================================== */

Settings.save=function(){

    ThemeManager.save();

    this.showMessage(

        "Settings saved successfully.",

        "success"

    );

};

/* ==========================================================
   RESET SETTINGS
========================================================== */

Settings.reset=function(){

    if(

        !confirm(

            "Reset all settings to default?"

        )

    ){

        return;

    }

    SettingsStorage.restoreDefaults();

    ThemeManager.settings=

    SettingsStorage.load();

    ThemeManager.loadForm();

    ThemeManager.refresh();

    this.showMessage(

        "Settings restored.",

        "success"

    );

};

/* ==========================================================
   EXPORT SETTINGS
========================================================== */

Settings.export=function(){

    SettingsStorage.export();

    this.showMessage(

        "Settings exported.",

        "success"

    );

};

/* ==========================================================
   IMPORT SETTINGS
========================================================== */

Settings.import=function(file){

    SettingsStorage.import(

        file

    );

};

/* ==========================================================
   NOTIFICATION
========================================================== */

Settings.showMessage=function(

    message,

    type="success"

){

    console.log(

        `[${type.toUpperCase()}] ${message}`

    );

};

/* ==========================================================
   EVENTS
========================================================== */

Settings.bindEvents=function(){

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

        "resetSettings"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.reset();

        }

    );

};

/* ==========================================================
   REFRESH SETTINGS
========================================================== */

Settings.refresh=function(){

    ThemeManager.settings=

    SettingsStorage.load();

    ThemeManager.loadForm();

    ThemeManager.refresh();

};

/* ==========================================================
   IMPORT FILE
========================================================== */

Settings.openImportDialog=function(){

    const input=

    document.createElement(

        "input"

    );

    input.type="file";

    input.accept=

    ".json";

    input.addEventListener(

        "change",

        event=>{

            const file=

            event.target.files[0];

            if(file){

                this.import(

                    file

                );

            }

        }

    );

    input.click();

};

/* ==========================================================
   KEYBOARD SHORTCUTS
========================================================== */

Settings.keyboardShortcuts=function(){

    document.addEventListener(

        "keydown",

        event=>{

            if(

                event.ctrlKey &&

                event.key.toLowerCase()==="s"

            ){

                event.preventDefault();

                this.save();

            }

        }

    );

};

/* ==========================================================
   DESTROY
========================================================== */

Settings.destroy=function(){

    this.initialized=false;

};

/* ==========================================================
   BEFORE UNLOAD
========================================================== */

window.addEventListener(

    "beforeunload",

    ()=>{

        ThemeManager.save();

    }

);

/* ==========================================================
   INITIALIZE MODULE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Settings.init();

        Settings.keyboardShortcuts();

    }

);