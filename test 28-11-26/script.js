// let data = []
// async function fetching(url) {
//     try {
//         let response = await fetch(url);

//         if (!response.ok) { throw new Error("error"); }

//         let array = await response.json();
//         data=array;
//         return card(array)
//     }
//     catch (mess) {
//         console.log(mess)
//     }
// }

// function card(arr) {
//     const parent = document.querySelector('.parent');
//     parent.innerHTML='';

//     const fragments = document.createDocumentFragment();

//     for (const obj of arr) {

//         const child = document.createElement('div');
//         child.className = 'child';

//         const usersname = document.createElement('p');
//         usersname.textContent = obj.username;

//         const email = document.createElement('p');
//         email.textContent = obj.email;

//         child.append(usersname, email)
//         fragments.append(child)

//     }
//     parent.append(fragments)
// }

// let input = document.getElementById('input');
// input.addEventListener('input', ((x) => {

//     let enteredvalue = x.target.value.trim().toLowerCase();

//     let searchdata = data.filter((obj) =>obj.username.trim().toLowerCase().includes(enteredvalue));

//     card(searchdata);
// }))

// fetching('https://jsonplaceholder.typicode.com/users');




// const products = [
//  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
//  { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
//  { id: 3, name: "Shoes", price: 2000, category: "Fashion" },
//  { id: 4, name: "Watch", price: 5000, category: "Fashion" }
// ];

// let ansone=products.filter((obj)=>obj.category.includes('Electronics'))

// let anstwo=products.filter((obj)=>obj.price>5000)

// console.log(ansone,' ',anstwo,' ',products.reduce((acc,next)=>acc+next.price,0))


// 1 c
// 2 c
// 3 d
// 4
// 5 b
// 6 b
// 7 
// 8 a
// 9 a 
// 10 
// 11 b
// 12 c
// 13 a
// 14 a
// 15 d
// 16 
// 17 c
// 18 b
// 19 c
// 20 a
// 21 a
// 22 d
// 23 c
// 24 b
// 25 a


// let arr= ['Math101', 'Eng102'] ;
// for (const element in arr) {
//     arr[element]=`COURSE: ${arr[0]}`
// }
// console.log(arr)

// let arr=['Rahul Sharma', 'Anita Das'] 
// → ['rahul.sharma@regexsoftware.com', 'anita.das@regexsoftware.com']

// for (const element in arr) {
//     arr[element]=`${arr[element].split(' ').join('.').toLowerCase()}@regexsoftware.com`
// }
// console.log(arr)

//  let arr=[{ lesson: 'Lesson 1', completed: false }, { lesson: 'Lesson 2', completed: false }]
//  arr.forEach((obj)=>{
//     obj.completed='true';
//  })
//  console.log(arr)


// let arr=['EMP001', 'EMP002'] 
// // → ['001', '002']
// for (const index in arr) {
//     arr[index]=arr[index].slice(3)
  
// }
// console.log(arr)

// let arr = ['EMP001', 'EMP002'];

// arr.forEach((item, index) => {
//   arr[index] = item.slice(3);
// });

// let arr= ['a', 'b'] 
// // → [{'0: a'}, {'1: b'}]
// arr.forEach((x,index)=>{
//     arr[index]={[index]:x}
// })
// console.log(arr)

// let arr = ['a', 'b'];

// arr.forEach((x, index) => {
//   arr[index] = `${index}: ${x}`;
// });

// console.log(arr); // [ '0: a', '1: b' ]


