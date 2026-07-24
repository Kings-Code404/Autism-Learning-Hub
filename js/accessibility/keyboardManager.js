/* ==========================================================
   KEYBOARD MANAGER
   Autism Learning Hub
========================================================== */

const KeyboardManager={

    enabled:true,

    focusable:[],

    currentIndex:0

};

/* ==========================================================
   INITIALIZE
========================================================== */

KeyboardManager.init=function(){

    this.refresh();

    this.bindEvents();

};

/* ==========================================================
   REFRESH ELEMENTS
========================================================== */

KeyboardManager.refresh=function(){

    this.focusable=

    Array.from(

        document.querySelectorAll(

            'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'

        )

    ).filter(

        element=>

        !element.disabled&&

        element.offsetParent!==null

    );

};

/* ==========================================================
   ENABLE
========================================================== */

KeyboardManager.enable=function(){

    this.enabled=true;

};

/* ==========================================================
   DISABLE
========================================================== */

KeyboardManager.disable=function(){

    this.enabled=false;

};

/* ==========================================================
   FOCUS CURRENT
========================================================== */

KeyboardManager.focus=function(){

    if(

        !this.enabled||

        this.focusable.length===0

    ){

        return;

    }

    this.focusable[

        this.currentIndex

    ].focus();

};

/* ==========================================================
   NEXT
========================================================== */

KeyboardManager.next=function(){

    if(

        !this.enabled

    ){

        return;

    }

    this.currentIndex++;

    if(

        this.currentIndex>=

        this.focusable.length

    ){

        this.currentIndex=0;

    }

    this.focus();

};

/* ==========================================================
   PREVIOUS
========================================================== */

KeyboardManager.previous=function(){

    if(

        !this.enabled

    ){

        return;

    }

    this.currentIndex--;

    if(

        this.currentIndex<0

    ){

        this.currentIndex=

        this.focusable.length-1;

    }

    this.focus();

};

/* ==========================================================
   ACTIVATE
========================================================== */

KeyboardManager.activate=function(){

    const element=

    this.focusable[

        this.currentIndex

    ];

    if(element){

        element.click();

    }

};

/* ==========================================================
   KEYBOARD EVENTS
========================================================== */

KeyboardManager.bindEvents=function(){

    document.addEventListener(

        "keydown",

        event=>{

            if(

                !this.enabled

            ){

                return;

            }

            switch(event.key){

                case"ArrowRight":

                case"ArrowDown":

                    event.preventDefault();

                    this.next();

                    break;

                case"ArrowLeft":

                case"ArrowUp":

                    event.preventDefault();

                    this.previous();

                    break;

                case"Enter":

                case" ":

                    event.preventDefault();

                    this.activate();

                    break;

                case"Home":

                    event.preventDefault();

                    this.currentIndex=0;

                    this.focus();

                    break;

                case"End":

                    event.preventDefault();

                    this.currentIndex=

                    this.focusable.length-1;

                    this.focus();

                    break;

            }

        }

    );

};

/* ==========================================================
   UPDATE CURRENT FOCUS
========================================================== */

KeyboardManager.trackFocus=function(){

    document.addEventListener(

        "focusin",

        event=>{

            const index=

            this.focusable.indexOf(

                event.target

            );

            if(

                index!==-1

            ){

                this.currentIndex=

                index;

            }

        }

    );

};

/* ==========================================================
   OBSERVE DOM
========================================================== */

KeyboardManager.observe=function(){

    const observer=

    new MutationObserver(

        ()=>{

            this.refresh();

        }

    );

    observer.observe(

        document.body,

        {

            childList:true,

            subtree:true

        }

    );

};

/* ==========================================================
   FOCUS FIRST
========================================================== */

KeyboardManager.focusFirst=function(){

    if(

        this.focusable.length

    ){

        this.currentIndex=0;

        this.focus();

    }

};  

/* ==========================================================
   BUTTON EVENTS
========================================================== */

KeyboardManager.bindButtons=function(){

    document

    .getElementById(

        "enableKeyboard"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.enable();

            this.focusFirst();

        }

    );

    document

    .getElementById(

        "disableKeyboard"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.disable();

        }

    );

};

/* ==========================================================
   FOCUS HIGHLIGHT
========================================================== */

KeyboardManager.highlight=function(){

    document.addEventListener(

        "focusin",

        event=>{

            event.target.classList.add(

                "keyboard-focus"

            );

        }

    );

    document.addEventListener(

        "focusout",

        event=>{

            event.target.classList.remove(

                "keyboard-focus"

            );

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        KeyboardManager.init();

        KeyboardManager.trackFocus();

        KeyboardManager.observe();

        KeyboardManager.bindButtons();

        KeyboardManager.highlight();

    }

);