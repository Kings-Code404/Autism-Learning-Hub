const student = JSON.parse(localStorage.getItem("currentStudent"));

if (!student) {

    window.location.href = "students.html";

}

document.getElementById("studentName").textContent =
`Hello, ${student.name}`;

document.getElementById("starCount").textContent =
student.stars;

document.getElementById("level").textContent =
student.level;

document.getElementById("progressBar").style.width =
student.progress + "%";

document.getElementById("progressText").textContent =
student.progress + "%";

const activityList =
document.getElementById("activityList");

student.activities.forEach(activity=>{

    const card=document.createElement("div");

    card.className="activity-card";

    card.innerHTML=`

        <h3>${activity}</h3>

        <p>Practice today's lesson.</p>

        <button class="btn primary">

            Start Activity

        </button>

    `;

    card.querySelector("button").addEventListener("click",()=>{

if(activity==="Mouse"){

window.location.href="activities/mouse.html";

return;

}

alert(activity + " module is under development.");

});

 card.querySelector("button").addEventListener("click",()=>{

if(activity==="Paint"){

window.location.href="activities/paint.html";

return;

}

alert(activity + " module is under development.");

});


card.querySelector("button").addEventListener("click",()=>{

if(activity==="Typing Name"){

window.location.href="activities/keyboard.html";

return;

}

alert(activity + " module is under development.");

});

    activityList.appendChild(card);

});