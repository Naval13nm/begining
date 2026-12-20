let add=(a,b)=>a+b;
let sq=(x)=>x*x;
let cub=(x)=>x*x*x;
console.log(cub(sq(add(1,2))))

// whenever we uses any functions output as an input of any other fn then it is called as cposite fn above is the first way or we can use compose and pipe 