// primitive 
// 7-types : String, Number,Boolean,null,undefined,Symbol,BigInt

const score =100
const scoreValue = 100.3

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId); // this statement gives false result 
 
//const bigNumber = 234567890567345678


//Reference (Non-Primitive)
// Array, Objects, Functions

const heros = ["shakitman", "naagraj", "doga"]
let myObj = {
    name: "prince" ,
    age : 22 ,
}
console.log(myObj);

const myFunction = function(){
    console.log("Hello World")
}
console.log(typeof anotherId)


// +++++++++++++++++++++++++++++++++++++++++++++++++
// Stack(Primitive) , Heap(Non-Primitive)
//stack = jab bhi koi chij lenge uska copy milta hai 
// Heap = jab bhi koi value lete hai uska original value hi milta hai 

let myYoutube = "princeyadav.com"
let anothername = myYoutube

anothername = "chaiaurcode"

console.log(myYoutube); // output = princeyadav.com
console.log(anothername);// output = chaiaurcode

let userOne = {
    email : "user@google.com",
     upi: "user@ybl"
}

let userTwo = userOne
userTwo.emial = "princebabu@gmail.com"

console.log(userOne.email);// output = "user@google.com"
console.log(userTwo.email);// output = "user@google.com" dono me output same hi aayega aur ham object bna rhe hai to dot operator use krte hai 



