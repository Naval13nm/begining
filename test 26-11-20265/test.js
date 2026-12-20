
async function fetching(url) {
    try {

        let response = await fetch(url)

        if (!response.ok) {
            throw new Error('error')
            return
        }

        let data = await response.json();

        return create(data)
    }

    catch (mess) {
        console.log(mess)
    }
}



function create(data) {
    let parent = document.querySelector('.parent')
    let fragment = document.createDocumentFragment();

    for (const obj of data) {
        let child = document.createElement('div');
        child.className = 'child';

        let username = document.createElement('p');
        username.textContent = obj.username;

        let email = document.createElement('p');
        email.textContent = obj.email;

        child.append(username, email)
        fragment.append(child);

    }

    parent.append(fragment);

}

fetching('https://jsonplaceholder.typicode.com/users')

const students = [
    { name: "Aman", marks: 85 },
    { name: "Rohit", marks: 35 },
    { name: "Priya", marks: 92 },
    { name: "Neha", marks: 45 },
    { name: "Karan", marks: 75 }
];

let ans1 = students.filter((x) => x.marks > 50)
console.log(ans1)

// let ans2=;

// ans1.forEach((x)=>x.marks)

// console.log(ans2)

for (const obj of ans1) {
    let parent = document.querySelector('.parent')

    let child = document.createElement('ul');
    child.className = 'child';

    let name = document.createElement('li');
    name.textContent = obj.name;
    let marks = document.createElement('li');
    marks.textContent = obj.marks;
    

    child.append(name,marks);
    parent.append(child)
}



// q1 d
// q2 b
// q3 c
// q4 d
// q5 b
// q6 c
// q7 b
// q8 b
// q9 b
// q10 c