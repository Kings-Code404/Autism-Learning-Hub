/* ==========================================================
   VOICE MANAGER
   Autism Learning Hub
========================================================== */

const VoiceManager={

    speech:null,

    voices:[],

    currentVoice:null,

    enabled:false

};

/* ==========================================================
   INITIALIZE
========================================================== */

VoiceManager.init=function(){

    if(

        !("speechSynthesis" in window)

    ){

        console.warn(

            "Speech synthesis not supported."

        );

        return;

    }

    this.loadVoices();

    speechSynthesis.onvoiceschanged=()=>{

        this.loadVoices();

    };

};

/* ==========================================================
   LOAD VOICES
========================================================== */

VoiceManager.loadVoices=function(){

    this.voices=

    speechSynthesis.getVoices();

    this.currentVoice=

    this.voices.find(

        voice=>voice.lang.startsWith("en")

    )||

    this.voices[0];

};

/* ==========================================================
   SPEAK
========================================================== */

VoiceManager.speak=function(

    text

){

    if(

        !this.enabled||

        !text

    ){

        return;

    }

    speechSynthesis.cancel();

    this.speech=

    new SpeechSynthesisUtterance(

        text

    );

    this.speech.voice=

    this.currentVoice;

    this.speech.rate=1;

    this.speech.pitch=1;

    this.speech.volume=1;

    speechSynthesis.speak(

        this.speech

    );

};

/* ==========================================================
   PAUSE
========================================================== */

VoiceManager.pause=function(){

    if(

        speechSynthesis.speaking

    ){

        speechSynthesis.pause();

    }

};

/* ==========================================================
   RESUME
========================================================== */

VoiceManager.resume=function(){

    if(

        speechSynthesis.paused

    ){

        speechSynthesis.resume();

    }

};

/* ==========================================================
   STOP
========================================================== */

VoiceManager.stop=function(){

    speechSynthesis.cancel();

};

/* ==========================================================
   ENABLE
========================================================== */

VoiceManager.enable=function(){

    this.enabled=true;

};

/* ==========================================================
   DISABLE
========================================================== */

VoiceManager.disable=function(){

    this.enabled=false;

    this.stop();

};

/* ==========================================================
   SPEECH RATE
========================================================== */

VoiceManager.setRate=function(rate){

    if(

        typeof rate!=="number"

    ){

        return;

    }

    this.rate=

    Math.min(

        2,

        Math.max(

            0.5,

            rate

        )

    );

};

/* ==========================================================
   SPEECH PITCH
========================================================== */

VoiceManager.setPitch=function(pitch){

    if(

        typeof pitch!=="number"

    ){

        return;

    }

    this.pitch=

    Math.min(

        2,

        Math.max(

            0,

            pitch

        )

    );

};

/* ==========================================================
   SPEECH VOLUME
========================================================== */

VoiceManager.setVolume=function(volume){

    if(

        typeof volume!=="number"

    ){

        return;

    }

    this.volume=

    Math.min(

        1,

        Math.max(

            0,

            volume

        )

    );

};

/* ==========================================================
   READ FOCUSED ELEMENT
========================================================== */

VoiceManager.readFocused=function(){

    document.addEventListener(

        "focusin",

        event=>{

            if(

                !this.enabled

            ){

                return;

            }

            const element=

            event.target;

            const text=

                element.getAttribute(

                    "aria-label"

                )

                ||

                element.innerText

                ||

                element.value

                ||

                element.placeholder;

            if(text){

                this.speak(

                    text

                );

            }

        }

    );

};

/* ==========================================================
   READ PAGE TITLE
========================================================== */

VoiceManager.readPageTitle=function(){

    if(

        !this.enabled

    ){

        return;

    }

    this.speak(

        document.title

    );

};

/* ==========================================================
   BUTTON EVENTS
========================================================== */

VoiceManager.bindEvents=function(){

    document

    .getElementById(

        "playVoice"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.enable();

            this.readPageTitle();

        }

    );

    document

    .getElementById(

        "pauseVoice"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.pause();

        }

    );

    document

    .getElementById(

        "stopVoice"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.stop();

        }

    );

};

/* ==========================================================
   READ ACCESSIBILITY TIPS
========================================================== */

VoiceManager.readTips=function(){

    const section=

    document.querySelector(

        ".tips-section"

    );

    if(

        !section||

        !this.enabled

    ){

        return;

    }

    this.speak(

        section.innerText

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        VoiceManager.init();

        VoiceManager.bindEvents();

        VoiceManager.readFocused();

    }

);