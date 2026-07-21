"use strict";

/* ==========================================================
   AUTISM LEARNING HUB
   Audio Engine
========================================================== */

const AudioEngine={

    audio:new Audio(),

    playlist:[],

    currentIndex:0,

    currentTrack:null,

    volume:1,

    repeat:false,

    autoplay:false,

    isPlaying:false,

    speech:null

};

AudioEngine.init=function(){

    this.audio.volume=this.volume;

    this.registerEvents();

};

AudioEngine.registerEvents=function(){

    this.audio.addEventListener(

        "ended",

        ()=>{

            this.onEnded();

        }

    );

    this.audio.addEventListener(

        "play",

        ()=>{

            this.isPlaying=true;

        }

    );

    this.audio.addEventListener(

        "pause",

        ()=>{

            this.isPlaying=false;

        }

    );

};

AudioEngine.loadPlaylist=function(list){

    this.playlist=list;

    this.currentIndex=0;

    this.currentTrack=list[0];

};

AudioEngine.play=function(file){

    if(file){

        this.audio.src=file;

        this.currentTrack=file;

    }

    this.audio.play()

    .catch(()=>{

        console.log(

            "Unable to play audio."

        );

    });

};

AudioEngine.pause=function(){

    this.audio.pause();

};

AudioEngine.stop=function(){

    this.audio.pause();

    this.audio.currentTime=0;

};

AudioEngine.resume=function(){

    this.audio.play();

};

AudioEngine.next=function(){

    if(

        this.currentIndex>=

        this.playlist.length-1

    ){

        this.currentIndex=0;

    }

    else{

        this.currentIndex++;

    }

    this.play(

        this.playlist[

            this.currentIndex

        ].audio

    );

};

AudioEngine.previous=function(){

    if(

        this.currentIndex<=0

    ){

        this.currentIndex=

        this.playlist.length-1;

    }

    else{

        this.currentIndex--;

    }

    this.play(

        this.playlist[

            this.currentIndex

        ].audio

    );

};

AudioEngine.toggleRepeat=function(){

    this.repeat=

    !this.repeat;

};

AudioEngine.onEnded=function(){

    if(this.repeat){

        this.play();

        return;

    }

    if(this.autoplay){

        this.next();

    }

};

AudioEngine.setVolume=function(value){

    this.volume=value;

    this.audio.volume=value;

};

AudioEngine.mute=function(){

    this.audio.muted=true;

};

AudioEngine.unmute=function(){

    this.audio.muted=false;

};

AudioEngine.reward=function(type){

    if(

        !SoundDatabase.rewards[type]

    ){

        return;

    }

    const reward=new Audio(

        SoundDatabase

        .rewards[type]

    );

    reward.play();

};

AudioEngine.speak=function(text){

    if(

        !window.speechSynthesis

    ){

        return;

    }

    window.speechSynthesis.cancel();

    this.speech=

    new SpeechSynthesisUtterance(

        text

    );

    this.speech.rate=.8;

    this.speech.pitch=1;

    this.speech.volume=1;

    window.speechSynthesis.speak(

        this.speech

    );

};

AudioEngine.stopSpeaking=function(){

    if(

        window.speechSynthesis

    ){

        window.speechSynthesis.cancel();

    }

};

AudioEngine.playItem=function(item){

    if(item.audio){

        this.play(item.audio);

    }

    else{

        this.speak(item.text);

    }

};

AudioEngine.current=function(){

    return this.playlist[

        this.currentIndex

    ];

};

AudioEngine.reset=function(){

    this.stop();

    this.playlist=[];

    this.currentIndex=0;

    this.repeat=false;

    this.autoplay=false;

};

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        AudioEngine.init();

    }

);