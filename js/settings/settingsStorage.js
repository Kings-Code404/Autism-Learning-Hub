/* ==========================================================
   SETTINGS STORAGE
   Autism Learning Hub
========================================================== */

const SettingsStorage={

    key:"autismLearningSettings",

    defaults:{

        theme:"light",

        fontSize:"medium",

        language:"en",

        voice:"male",

        soundEffects:true,

        backgroundMusic:false,

        animations:true,

        animationSpeed:"normal",

        highContrast:false,

        largeButtons:false,

        voiceInstructions:true,

        keyboardNavigation:true

    }

};

/* ==========================================================
   LOAD SETTINGS
========================================================== */

SettingsStorage.load=function(){

    const data=

    localStorage.getItem(

        this.key

    );

    if(!data){

        return{

            ...this.defaults

        };

    }

    return{

        ...this.defaults,

        ...JSON.parse(data)

    };

};

/* ==========================================================
   SAVE SETTINGS
========================================================== */

SettingsStorage.save=function(settings){

    localStorage.setItem(

        this.key,

        JSON.stringify(

            settings

        )

    );

};

/* ==========================================================
   GET SETTING
========================================================== */

SettingsStorage.get=function(key){

    const settings=

    this.load();

    return settings[key];

};

/* ==========================================================
   UPDATE SETTING
========================================================== */

SettingsStorage.set=function(

    key,

    value

){

    const settings=

    this.load();

    settings[key]=value;

    this.save(

        settings

    );

};

/* ==========================================================
   RESET SETTINGS
========================================================== */

SettingsStorage.reset=function(){

    localStorage.setItem(

        this.key,

        JSON.stringify(

            this.defaults

        )

    );

    return{

        ...this.defaults

    };

};

/* ==========================================================
   HAS SETTINGS
========================================================== */

SettingsStorage.exists=function(){

    return localStorage.getItem(

        this.key

    )!==null;

};

/* ==========================================================
   EXPORT SETTINGS
========================================================== */

SettingsStorage.export=function(){

    const settings=

    this.load();

    const blob=

    new Blob(

        [

            JSON.stringify(

                settings,

                null,

                2

            )

        ],

        {

            type:

            "application/json"

        }

    );

    const url=

    URL.createObjectURL(

        blob

    );

    const link=

    document.createElement(

        "a"

    );

    link.href=url;

    link.download=

    "settings.json";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   IMPORT SETTINGS
========================================================== */

SettingsStorage.import=function(file){

    const reader=

    new FileReader();

    reader.onload=(event)=>{

        try{

            const settings=

            JSON.parse(

                event.target.result

            );

            this.save(

                {

                    ...this.defaults,

                    ...settings

                }

            );

            alert(

                "Settings imported successfully."

            );

            location.reload();

        }

        catch(error){

            alert(

                "Invalid settings file."

            );

        }

    };

    reader.readAsText(

        file

    );

};

/* ==========================================================
   CLEAR STORAGE
========================================================== */

SettingsStorage.clear=function(){

    localStorage.removeItem(

        this.key

    );

};

/* ==========================================================
   STORAGE INFO
========================================================== */

SettingsStorage.info=function(){

    const settings=

    this.load();

    return{

        key:this.key,

        total:

        Object.keys(

            settings

        ).length,

        size:

        JSON.stringify(

            settings

        ).length+

        " bytes"

    };

};

/* ==========================================================
   RESTORE DEFAULTS
========================================================== */

SettingsStorage.restoreDefaults=function(){

    this.clear();

    this.save(

        this.defaults

    );

    return this.load();

};

/* ==========================================================
   INITIALIZE
========================================================== */

SettingsStorage.init=function(){

    if(

        !this.exists()

    ){

        this.save(

            this.defaults

        );

    }

};

SettingsStorage.init();