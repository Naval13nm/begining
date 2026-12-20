const students = [
    { name: "Aman", marks: 85 },
    { name: "Rohit", marks: 35 },
    { name: "Priya", marks: 92 },
    { name: "Neha", marks: 45 },
    { name: "Karan", marks: 75 }
];

let ans = [];




while (students.length>0) {
    let min=0;

    for (let i = 1; i < students.length; i++) {
        if (students[min].marks>students[i].marks) {
           min=i;
           
        }
        ans.push(students.splice(min,1)[0]);
    }
}

console.log(students)
console.log(ans)