/* ==========================================================
   TABLE MANAGER
   Autism Learning Hub
========================================================== */

const TableManager={

    students:[]

};

/* ==========================================================
   INITIALIZE
========================================================== */

TableManager.init=function(){

    this.loadStudents();

    this.renderTable();

    this.renderLeaderboard();

    this.bindEvents();

};

/* ==========================================================
   LOAD STUDENTS
========================================================== */

TableManager.loadStudents=function(){

    this.students=

    StudentStorage.getAll();

};

/* ==========================================================
   CALCULATE ACCURACY
========================================================== */

TableManager.getAccuracy=function(student){

    return Math.round(

        (

            student.progress.mouse+

            student.progress.paint+

            student.progress.keyboard+

            student.progress.listening

        )/4

    );

};

/* ==========================================================
   RENDER TABLE
========================================================== */

TableManager.renderTable=function(){

    const tbody=

    document.getElementById(

        "analyticsTable"

    );

    if(!tbody){

        return;

    }

    tbody.innerHTML="";

    this.students.forEach(student=>{

        const row=

        document.createElement(

            "tr"

        );

        row.innerHTML=`

            <td>${student.name}</td>

            <td>${student.progress.mouse}%</td>

            <td>${student.progress.paint}%</td>

            <td>${student.progress.keyboard}%</td>

            <td>${student.progress.listening}%</td>

            <td>⭐ ${student.stars}</td>

            <td>${this.getAccuracy(student)}%</td>

        `;

        tbody.appendChild(

            row

        );

    });

};

/* ==========================================================
   SORT STUDENTS
========================================================== */

TableManager.sortStudents=function(){

    this.students.sort(

        (a,b)=>

        b.stars-

        a.stars

    );

};

/* ==========================================================
   LEADERBOARD
========================================================== */

TableManager.renderLeaderboard=function(){

    const board=

    document.getElementById(

        "leaderboard"

    );

    if(!board){

        return;

    }

    board.innerHTML="";

    this.sortStudents();

    this.students

    .slice(0,5)

    .forEach(

        (

            student,

            index

        )=>{

            const card=

            document.createElement(

                "div"

            );

            card.className=

            "leader-card";

            card.innerHTML=`

                <div class="leader-rank">

                    ${index+1}

                </div>

                <div class="leader-info">

                    <h3>

                        ${student.name}

                    </h3>

                    <p>

                        Accuracy:

                        ${this.getAccuracy(student)}%

                    </p>

                </div>

                <div class="leader-stars">

                    ⭐ ${student.stars}

                </div>

            `;

            board.appendChild(

                card

            );

        }

    );

};

/* ==========================================================
   SEARCH STUDENTS
========================================================== */

TableManager.search=function(keyword){

    keyword=

    keyword.toLowerCase();

    const rows=

    document.querySelectorAll(

        "#analyticsTable tr"

    );

    rows.forEach(row=>{

        const name=

        row.children[0]

        .textContent

        .toLowerCase();

        row.style.display=

        name.includes(

            keyword

        )

        ?

        ""

        :

        "none";

    });

};

/* ==========================================================
   FILTER BY ACCURACY
========================================================== */

TableManager.filter=function(level){

    const rows=

    document.querySelectorAll(

        "#analyticsTable tr"

    );

    rows.forEach(row=>{

        const accuracy=

        parseInt(

            row.children[6]

            .textContent

        );

        let show=false;

        switch(level){

            case "high":

                show=

                accuracy>=80;

                break;

            case "medium":

                show=

                accuracy>=50&&

                accuracy<80;

                break;

            case "low":

                show=

                accuracy<50;

                break;

            default:

                show=true;

        }

        row.style.display=

        show

        ?

        ""

        :

        "none";

    });

};

/* ==========================================================
   REFRESH
========================================================== */

TableManager.refresh=function(){

    this.loadStudents();

    this.renderTable();

    this.renderLeaderboard();

};

/* ==========================================================
   EXPORT CSV
========================================================== */

TableManager.exportCSV=function(){

    let csv=

    "Student,Mouse,Paint,Typing,Listening,Stars,Accuracy\n";

    this.students.forEach(student=>{

        csv+=

        `${student.name},${student.progress.mouse},${student.progress.paint},${student.progress.keyboard},${student.progress.listening},${student.stars},${this.getAccuracy(student)}\n`;

    });

    const blob=

    new Blob(

        [csv],

        {

            type:

            "text/csv"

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

    link.href=

    url;

    link.download=

    "analytics-table.csv";

    link.click();

    URL.revokeObjectURL(

        url

    );

};

/* ==========================================================
   PRINT TABLE
========================================================== */

TableManager.print=function(){

    window.print();

};

/* ==========================================================
   EVENTS
========================================================== */

TableManager.bindEvents=function(){

    document

    .getElementById(

        "exportAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.exportCSV();

        }

    );

    document

    .getElementById(

        "printAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.print();

        }

    );

    document

    .getElementById(

        "refreshAnalytics"

    )

    ?.addEventListener(

        "click",

        ()=>{

            this.refresh();

        }

    );

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        TableManager.init();

    }

);