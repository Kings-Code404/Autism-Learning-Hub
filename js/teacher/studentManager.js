/* ==========================================================
   STUDENT MANAGER
   Autism Learning Hub
========================================================== */

const StudentManager={

    students:[],

    selectedStudent:null

};

/* ==========================================================
   INITIALIZE
========================================================== */

StudentManager.init=function(){

    this.loadStudents();

    this.render();

    this.populateDropdown();

    this.bindEvents();

};

/* ==========================================================
   LOAD STUDENTS
========================================================== */

StudentManager.loadStudents=function(){

    this.students=

    StudentStorage.getAll();

};

/* ==========================================================
   RENDER STUDENTS
========================================================== */

StudentManager.render=function(){

    const container=

    document.getElementById(

        "studentList"

    );

    if(!container){

        return;

    }

    container.innerHTML="";

    if(this.students.length===0){

        container.innerHTML=`

            <div class="empty-state">

                <h3>

                    No Students Found

                </h3>

                <p>

                    Click "Add Student" to create your first student.

                </p>

            </div>

        `;

        return;

    }

    this.students.forEach(student=>{

        const card=

        document.createElement(

            "div"

        );

        card.className=

        "student-card";

        card.dataset.id=

        student.id;

        card.innerHTML=`

            <img src="${student.photo}"

                 alt="${student.name}">

            <h3>

                ${student.name}

            </h3>

            <p>

                Age : ${student.age}

            </p>

            <p>

                ${student.gender}

            </p>

            <span class="student-stars">

                ⭐ ${student.stars}

            </span>

        `;

        container.appendChild(

            card

        );

    });

};

/* ==========================================================
   DROPDOWN
========================================================== */

StudentManager.populateDropdown=function(){

    const select=

    document.getElementById(

        "studentSelect"

    );

    if(!select){

        return;

    }

    select.innerHTML=

    `<option value="">

        Choose Student

    </option>`;

    this.students.forEach(student=>{

        const option=

        document.createElement(

            "option"

        );

        option.value=

        student.id;

        option.textContent=

        student.name;

        select.appendChild(

            option

        );

    });

};

/* ==========================================================
   REFRESH
========================================================== */

StudentManager.refresh=function(){

    this.loadStudents();

    this.render();

    this.populateDropdown();

};

/* ==========================================================
   FIND
========================================================== */

StudentManager.find=function(id){

    return this.students.find(

        student=>

        student.id===id

    );

};

/* ==========================================================
   ADD STUDENT
========================================================== */

StudentManager.addStudent=function(){

    const name=

    prompt(

        "Enter Student Name"

    );

    if(!name){

        return;

    }

    const age=

    prompt(

        "Enter Age"

    );

    const gender=

    prompt(

        "Enter Gender"

    );

    const student=

    StudentStorage.create({

        name:name,

        age:parseInt(age)||0,

        gender:gender||"",

        photo:"../assets/images/avatar.png"

    });

    StudentStorage.add(

        student

    );

    this.refresh();

};

/* ==========================================================
   EDIT STUDENT
========================================================== */

StudentManager.editStudent=function(){

    if(!this.selectedStudent){

        alert(

            "Select a student first."

        );

        return;

    }

    const student=

    this.find(

        this.selectedStudent

    );

    const name=

    prompt(

        "Student Name",

        student.name

    );

    if(!name){

        return;

    }

    const age=

    prompt(

        "Age",

        student.age

    );

    const gender=

    prompt(

        "Gender",

        student.gender

    );

    StudentStorage.update(

        student.id,

        {

            name:name,

            age:parseInt(age),

            gender:gender

        }

    );

    this.refresh();

};

/* ==========================================================
   DELETE STUDENT
========================================================== */

StudentManager.deleteStudent=function(){

    if(!this.selectedStudent){

        alert(

            "Select a student first."

        );

        return;

    }

    if(

        !confirm(

            "Delete this student?"

        )

    ){

        return;

    }

    StudentStorage.remove(

        this.selectedStudent

    );

    this.selectedStudent=null;

    this.refresh();

};

/* ==========================================================
   SEARCH STUDENT
========================================================== */

StudentManager.search=function(

    keyword

){

    keyword=

    keyword.toLowerCase();

    const cards=

    document.querySelectorAll(

        ".student-card"

    );

    cards.forEach(card=>{

        const name=

        card.querySelector(

            "h3"

        )

        .textContent

        .toLowerCase();

        card.style.display=

        name.includes(

            keyword

        )

        ?

        "block"

        :

        "none";

    });

};

/* ==========================================================
   SELECT STUDENT
========================================================== */

StudentManager.select=function(id){

    this.selectedStudent=id;

    document

    .querySelectorAll(

        ".student-card"

    )

    .forEach(card=>{

        card.classList.remove(

            "selected"

        );

    });

    const active=

    document.querySelector(

        `[data-id="${id}"]`

    );

    if(active){

        active.classList.add(

            "selected"

        );

    }

};

/* ==========================================================
   UPDATE STATISTICS
========================================================== */

StudentManager.updateStatistics=function(){

    const stats=

    StudentStorage.statistics();

    document.getElementById(

        "studentCount"

    ).textContent=

    stats.total;

    document.getElementById(

        "teacherStars"

    ).textContent=

    stats.totalStars;

    document.getElementById(

        "teacherRewards"

    ).textContent=

    stats.totalBadges+

    stats.totalTrophies;

};

/* ==========================================================
   EVENTS
========================================================== */

StudentManager.bindEvents=function(){

    document

    .getElementById(

        "addStudent"

    )

    ?.addEventListener(

        "click",

        ()=>this.addStudent()

    );

    document

    .getElementById(

        "editStudent"

    )

    ?.addEventListener(

        "click",

        ()=>this.editStudent()

    );

    document

    .getElementById(

        "deleteStudent"

    )

    ?.addEventListener(

        "click",

        ()=>this.deleteStudent()

    );

    document

    .addEventListener(

        "click",

        event=>{

            const card=

            event.target.closest(

                ".student-card"

            );

            if(card){

                this.select(

                    card.dataset.id

                );

            }

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        StudentManager.init();

        StudentManager.updateStatistics();

    }

);