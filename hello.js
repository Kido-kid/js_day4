

const students = [
  { name: "Anu", marks: 78 },
  { name: "Rahul", marks: 45 },
  { name: "Meera", marks: 92 },
  { name: "Arjun", marks: 60 },
  { name: "Ammu" , marks: 49 },
  { name: "Malu" , marks: 55 },
  { name: "Ann" , marks: 22 },
  { name: "Priya" , marks: 98 },
  { name: "Sasi"  , marks: 52 },
  { name: "Rema" , marks: 58 }
];

//Q1 
console.log(students);
console.table(students);
students.forEach(student=>{
  console.log(`Name: ${student.name}, Mark:${student.marks}`);
}
);

//Q2
const averageMarks = students.reduce((sum, student)=>
       sum+ student.marks,0) /students.length;
console.log("Average Marks of Students : ",averageMarks);

//Q3
const studentsPassed = students.filter(student=> student.marks >=50);
console.log("Students Passed :");
studentsPassed.forEach(student=>{
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});

//Q4
const topper = students.reduce((max,student)=>{
   return (student.marks>max.marks) ? student : max;
}
);

console.log(`Topper student using reduce : Name:${topper.name} marks:${topper.marks} `);

const sortedStudentList = students.sort((a,b)=> b.marks-a.marks);
const topperStudent = sortedStudentList[0];
console.log("Topper student using sort method : ",topperStudent);

//Q5
function newStudent(name,marks){
  
    if(0>marks || 100<marks){
      console.error("Mark should be a number between 0 and 100");
      return
    }

    try{
      students.push({name,marks});
    console.log("New data Added",students.at(-1));
    }
    catch(error){console.error(error);}
  
}
newStudent("Hari",20);


//Q6
console.table(students);