const container = document.getElementById("studentContainer");
const search = document.getElementById("searchStudent");

let students = [];

async function loadStudents() {

    const response = await fetch("data/students.json");

    students = await response.json();

    displayStudents(students);

}

function displayStudents(list){

    container.innerHTML = "";

    list.forEach(student=>{

        const card=document.createElement("div");

        card.className="student-card";

        card.innerHTML=`

        <div class="student-avatar">👦</div>

        <h2>${student.name}</h2>

        <p><strong>Level:</strong> ${student.level}</p>

        <p><strong>⭐ Stars:</strong> ${student.stars}</p>

        <div class="progress">

            <span style="width:${student.progress}%"></span>

        </div>

        <button class="btn primary open-btn">

            Continue Learning

        </button>

        `;

        card.addEventListener("click",()=>{

            localStorage.setItem(
                "currentStudent",
                JSON.stringify(student)
            );

            window.location.href="dashboard.html";

        });

        container.appendChild(card);

    });

}

search.addEventListener("keyup",()=>{

    const value=search.value.toLowerCase();

    const filtered=students.filter(student=>

        student.name.toLowerCase().includes(value)

    );

    displayStudents(filtered);

});

loadStudents();