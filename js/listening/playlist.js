"use strict";

/* ==========================================================
   AUTISM LEARNING HUB
   Playlist Manager
========================================================== */

const Playlist={

    currentCategory:null,

    currentList:[],

    completedItems:[],

    storageKey:"als_listening_progress"

};

/* ==========================================================
   Initialize
========================================================== */

Playlist.init=function(){

    this.loadProgress();

};

/* ==========================================================
   Open Category
========================================================== */

Playlist.open=function(category){

    if(!SoundDatabase[category]){

        console.error("Category not found:",category);

        return;

    }

    this.currentCategory=category;

    this.currentList=[

        ...SoundDatabase[category]

    ];

    AudioEngine.loadPlaylist(

        this.currentList

    );

};

/* ==========================================================
   Get Current Playlist
========================================================== */

Playlist.get=function(){

    return this.currentList;

};

/* ==========================================================
   Current Item
========================================================== */

Playlist.current=function(){

    return this.currentList[

        AudioEngine.currentIndex

    ];

};

/* ==========================================================
   Play Current
========================================================== */

Playlist.play=function(){

    const item=this.current();

    if(!item){

        return;

    }

    AudioEngine.playItem(item);

};

/* ==========================================================
   Next
========================================================== */

Playlist.next=function(){

    AudioEngine.next();

};

/* ==========================================================
   Previous
========================================================== */

Playlist.previous=function(){

    AudioEngine.previous();

};

/* ==========================================================
   Repeat
========================================================== */

Playlist.repeat=function(){

    AudioEngine.toggleRepeat();

};

/* ==========================================================
   Shuffle Playlist
========================================================== */

Playlist.shuffle=function(){

    for(

        let i=this.currentList.length-1;

        i>0;

        i--

    ){

        const j=Math.floor(

            Math.random()*(i+1)

        );

        [

            this.currentList[i],

            this.currentList[j]

        ]=[

            this.currentList[j],

            this.currentList[i]

        ];

    }

    AudioEngine.loadPlaylist(

        this.currentList

    );

};

/* ==========================================================
   Mark Complete
========================================================== */

Playlist.complete=function(text){

    if(

        this.completedItems.includes(text)

    ){

        return;

    }

    this.completedItems.push(text);

    this.saveProgress();

};

/* ==========================================================
   Progress %
========================================================== */

Playlist.progress=function(){

    if(

        this.currentList.length===0

    ){

        return 0;

    }

    return Math.round(

        (

        this.completedItems.length/

        this.currentList.length

        )*100

    );

};

/* ==========================================================
   Save Progress
========================================================== */

Playlist.saveProgress=function(){

    localStorage.setItem(

        this.storageKey,

        JSON.stringify(

            this.completedItems

        )

    );

};

/* ==========================================================
   Load Progress
========================================================== */

Playlist.loadProgress=function(){

    const data=

    localStorage.getItem(

        this.storageKey

    );

    if(data){

        this.completedItems=

        JSON.parse(data);

    }

};

/* ==========================================================
   Reset Progress
========================================================== */

Playlist.reset=function(){

    this.completedItems=[];

    localStorage.removeItem(

        this.storageKey

    );

};

/* ==========================================================
   Category Completed
========================================================== */

Playlist.categoryCompleted=function(){

    return(

        this.completedItems.length>=

        this.currentList.length

    );

};

/* ==========================================================
   Unlock Next Category
========================================================== */

Playlist.unlockNext=function(){

    if(

        !this.categoryCompleted()

    ){

        return;

    }

    AudioEngine.reward(

        "success"

    );

    console.log(

        "Next category unlocked."

    );

};

/* ==========================================================
   Random Item
========================================================== */

Playlist.random=function(){

    const index=Math.floor(

        Math.random()*

        this.currentList.length

    );

    return this.currentList[index];

};

/* ==========================================================
   Search
========================================================== */

Playlist.search=function(keyword){

    keyword=

    keyword.toLowerCase();

    return this.currentList.filter(item=>

        item.text

        .toLowerCase()

        .includes(keyword)

    );

};

/* ==========================================================
   Statistics
========================================================== */

Playlist.statistics=function(){

    return{

        category:

        this.currentCategory,

        total:

        this.currentList.length,

        completed:

        this.completedItems.length,

        progress:

        this.progress()

    };

};

/* ==========================================================
   Auto Initialize
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        Playlist.init();

    }

);
