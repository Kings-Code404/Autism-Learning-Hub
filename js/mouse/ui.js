"use strict";

/* ==========================================================
   AUTISM LEARNING SYSTEM
   Mouse Practice
   UI Manager
========================================================== */

const UI = {

    loading:false,

    toastTimer:null,

    currentTheme:"light",

    sound:true,

    animations:true

};

function initializeUI(){

    initializeTheme();

    initializeAccessibility();

    initializeProgress();

    initializeButtons();

}

function showLoading(message="Loading..."){

    const loader=document.getElementById("loadingScreen");

    if(!loader) return;

    loader.style.display="flex";

    loader.querySelector(".loading-text").textContent=message;

    UI.loading=true;

}

function hideLoading(){

    const loader=document.getElementById("loadingScreen");

    if(!loader) return;

    loader.style.display="none";

    UI.loading=false;

}

function showToast(message,type="success"){

    const toast=document.getElementById("toast");

    if(!toast) return;

    clearTimeout(UI.toastTimer);

    toast.textContent=message;

    toast.className="toast";

    toast.classList.add(type);

    toast.classList.add("show");

    UI.toastTimer=setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

function openModal(title,content){

    const modal=document.getElementById("modal");

    if(!modal) return;

    modal.querySelector(".modal-title").innerHTML=title;

    modal.querySelector(".modal-body").innerHTML=content;

    modal.classList.add("show");

}

function closeModal(){

    document

    .getElementById("modal")

    ?.classList.remove("show");

}

function updateProgressBar(value){

    const bar=document.getElementById("progressBar");

    const text=document.getElementById("progressText");

    if(bar){

        bar.style.width=value+"%";

    }

    if(text){

        text.textContent=value+"%";

    }

}

function updateStudentCard(student){

    if(!student) return;

    document.getElementById("studentName").textContent=student.name;

    document.getElementById("studentLevel").textContent=RewardManager.level;

    document.getElementById("studentStars").textContent=RewardManager.stars;

}

function renderBadges(){

    const container=document.getElementById("badgeContainer");

    if(!container) return;

    container.innerHTML="";

    RewardManager.badges.forEach(badge=>{

        const card=document.createElement("div");

        card.className="badge-card";

        card.innerHTML=`

            <div class="badge-icon">🏅</div>

            <div>${badge.name}</div>

        `;

        container.appendChild(card);

    });

}

function celebrate(){

    for(let i=0;i<25;i++){

        const star=document.createElement("div");

        star.className="celebration-star";

        star.innerHTML="⭐";

        star.style.left=Math.random()*100+"vw";

        star.style.animationDelay=(Math.random()*2)+"s";

        document.body.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },3000);

    }

}

function animateStars(){

    const star=document.getElementById("studentStars");

    if(!star) return;

    star.classList.add("pulse");

    setTimeout(()=>{

        star.classList.remove("pulse");

    },600);

}

function initializeTheme(){

    const theme=

        localStorage.getItem("mouseTheme");

    if(theme){

        UI.currentTheme=theme;

        document.body.dataset.theme=theme;

    }

}

function toggleTheme(){

    UI.currentTheme=

    UI.currentTheme==="light"

    ?"dark"

    :"light";

    document.body.dataset.theme=

        UI.currentTheme;

    localStorage.setItem(

        "mouseTheme",

        UI.currentTheme

    );

}

function initializeAccessibility(){

    if(

        MOUSE_CONFIG.accessibility.largeText

    ){

        document.body.classList.add(

            "large-text"

        );

    }

    if(

        MOUSE_CONFIG.accessibility.highContrast

    ){

        document.body.classList.add(

            "high-contrast"

        );

    }

}

function playSound(name){

    if(!UI.sound) return;

    const audio=document.getElementById(name+"Sound");

    if(audio){

        audio.currentTime=0;

        audio.play();

    }

}

function toggleSound(){

    UI.sound=!UI.sound;

}

function updateLessonStatus(text){

    const label=document.getElementById("lessonStatus");

    if(label){

        label.textContent=text;

    }

}

function updateScore(score){

    const label=document.getElementById("scoreValue");

    if(label){

        label.textContent=score;

    }

}

function toggleSidebar(){

    document

    .getElementById("sidebar")

    ?.classList.toggle("open");

}

function toggleFullscreen(){

    if(!document.fullscreenElement){

        document.documentElement.requestFullscreen();

    }else{

        document.exitFullscreen();

    }

}

document.addEventListener("keydown",(event)=>{

    switch(event.key){

        case "Escape":

            closeModal();

            break;

        case "F11":

            event.preventDefault();

            toggleFullscreen();

            break;

    }

});

function refreshUI(){

    updateRewardUI();

    updateDashboard();

    renderBadges();

    updateProgressBar(

        LessonManager.lessonProgress

    );

}