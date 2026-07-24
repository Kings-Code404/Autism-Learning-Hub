/* ==========================================================
   STUDENT STORAGE
   Autism Learning Hub
========================================================== */

const StudentStorage={

    key:"autism_learning_students"

};

/* ==========================================================
   INITIALIZE
========================================================== */

StudentStorage.init=function(){

    if(

        !localStorage.getItem(

            this.key

        )

    ){

        localStorage.setItem(

            this.key,

            JSON.stringify([])

        );

    }

};

/* ==========================================================
   GET ALL STUDENTS
========================================================== */

StudentStorage.getAll=function(){

    return JSON.parse(

        localStorage.getItem(

            this.key

        )

    )||[];

};

/* ==========================================================
   SAVE STUDENTS
========================================================== */

StudentStorage.save=function(

    students

){

    localStorage.setItem(

        this.key,

        JSON.stringify(

            students

        )

    );

};  

/* ==========================================================
   ADD STUDENT
========================================================== */

StudentStorage.add=function(

    student

){

    const students=

    this.getAll();

    students.push(student);

    this.save(

        students

    );

};

/* ==========================================================
   GENERATE ID
========================================================== */

StudentStorage.generateId=function(){

    return "STD-"+

    Date.now()+"-"+

    Math.floor(

        Math.random()*1000

    );

};

/* ==========================================================
   DEFAULT STUDENT
========================================================== */

StudentStorage.create=function(data){

    return{

        id:

        this.generateId(),

        name:

        data.name||"",

        age:

        data.age||0,

        gender:

        data.gender||"",

        photo:

        data.photo||

        "../assets/images/avatar.png",

        stars:0,

        badges:[],

        trophies:[],

        completedActivities:0,

        progress:{

            mouse:0,

            paint:0,

            keyboard:0,

            listening:0

        },

        createdAt:

        new Date()

        .toLocaleString()

    };

};

/* ==========================================================
   FIND STUDENT
========================================================== */

StudentStorage.find=function(

    id

){

    return this.getAll().find(

        student=>

        student.id===id

    );

};

/* ==========================================================
   UPDATE STUDENT
========================================================== */

StudentStorage.update=function(

    id,

    updatedData

){

    const students=

    this.getAll();

    const index=

    students.findIndex(

        student=>student.id===id

    );

    if(index===-1){

        return false;

    }

    students[index]={

        ...students[index],

        ...updatedData

    };

    this.save(students);

    return true;

};

/* ==========================================================
   DELETE STUDENT
========================================================== */

StudentStorage.remove=function(

    id

){

    const students=

    this.getAll().filter(

        student=>student.id!==id

    );

    this.save(students);

};

/* ==========================================================
   ADD STARS
========================================================== */

StudentStorage.addStars=function(

    id,

    stars

){

    const student=

    this.find(id);

    if(!student){

        return;

    }

    student.stars+=stars;

    this.update(

        id,

        student

    );

};

/* ==========================================================
   UPDATE PROGRESS
========================================================== */

StudentStorage.updateProgress=function(

    id,

    module,

    value

){

    const student=

    this.find(id);

    if(!student){

        return;

    }

    student.progress[module]=

    value;

    this.update(

        id,

        student

    );

};

/* ==========================================================
   ADD BADGE
========================================================== */

StudentStorage.addBadge=function(

    id,

    badge

){

    const student=

    this.find(id);

    if(!student){

        return;

    }

    if(

        !student.badges.includes(

            badge

        )

    ){

        student.badges.push(

            badge

        );

    }

    this.update(

        id,

        student

    );

};

/* ==========================================================
   ADD TROPHY
========================================================== */

StudentStorage.addTrophy=function(

    id,

    trophy

){

    const student=

    this.find(id);

    if(!student){

        return;

    }

    if(

        !student.trophies.includes(

            trophy

        )

    ){

        student.trophies.push(

            trophy

        );

    }

    this.update(

        id,

        student

    );

};

/* ==========================================================
   COMPLETED ACTIVITIES
========================================================== */

StudentStorage.completeActivity=function(

    id

){

    const student=

    this.find(id);

    if(!student){

        return;

    }

    student.completedActivities++;

    this.update(

        id,

        student

    );

};

/* ==========================================================
   STATISTICS
========================================================== */

StudentStorage.statistics=function(){

    const students=

    this.getAll();

    return{

        total:

        students.length,

        totalStars:

        students.reduce(

            (

                total,

                student

            )=>

            total+

            student.stars,

            0

        ),

        totalBadges:

        students.reduce(

            (

                total,

                student

            )=>

            total+

            student.badges.length,

            0

        ),

        totalTrophies:

        students.reduce(

            (

                total,

                student

            )=>

            total+

            student.trophies.length,

            0

        )

    };

};

/* ==========================================================
   EXPORT DATA
========================================================== */

StudentStorage.export=function(){

    return JSON.stringify(

        this.getAll(),

        null,

        2

    );

};

/* ==========================================================
   IMPORT DATA
========================================================== */

StudentStorage.import=function(

    json

){

    try{

        const students=

        JSON.parse(json);

        this.save(students);

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

};

/* ==========================================================
   RESET DATABASE
========================================================== */

StudentStorage.reset=function(){

    localStorage.removeItem(

        this.key

    );

    this.init();

};

/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        StudentStorage.init();

    }

);