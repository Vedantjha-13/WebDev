// const mysym = Symbol("Key1"); The Symbol data type in JavaScript is a primitive type introduced in ES6. It represents a unique and immutable value often used as object property keys to avoid naming conflicts


// const user = {
//  name : "Vedant",
//  "fullname" : "Vedant jha",
//  age : 21,
//  location : "jaipur",
//  email: "V@gmail.com",
//  isloggedin: false,
//  lastlogindays:["Monday","saturday"],
//  [mysym] : "key1",

// }


// console.log(user.name);
// console.log(user["email"]);
// console.log(user["fullname"]); // accessing the value when it is decalared as string
// console.log(user[mysym]);
// //to access key first decalre it with [] and then access it with [] 

// user.email = "Ve@google.com"
// Object.freeze(user.email);// cant change the object value
// console.log(user.email);


// user.greeting = function(){
//     console.log(`hello this is ${this.name}`);
// }
// user.greeting2= function(){
//     console.log(`this is user`)
// }

// console.log(user.greeting());
// console.log(user.greeting2());


// obj part 2

const tinderuser ={
    email: "some@gmail.com",
    name: "AbortController",
    age:18,
}

// const regularuser ={
//     email:"bruh@gmail.com",
//     fullname: {
//         firstname: "bruh",
//         lastname: "dha"
//     }
// }
//optional chanining if use ?
// console.log(regularuser.fullname.firstname);

// obj using assign() it overwrites the the value with same data member mean if variable name is common if not common then it willl merge the object

// const obj1 = {
//     name: "chaddi"
// } 
// const obj2 = {
//     fname: "banyan"
// }

// const obj3 = Object.assign(obj1, obj2)
// console.log(obj3);

// const obj4 ={...obj1, ...obj2}
// console.log(obj4);


// const user =[
//     {
//     id : 1,
//     email: "V@gmail.com",
//     },
//     {

//     },
//     {

//     }
// ]

// user[1].email
// console.log(tinderuser);

// console.log(Object.keys(tinderuser));
// console.log(Object.values(tinderuser));
// console.log(Object.entries(tinderuser));

// console.log(tinderuser.hasOwnProperty('age'));

// object destructuring

// const course ={
//     name: "JS",
//     price: 999,
//     courseinstructor: "hitesh"
// }
// console.log(course.courseinstructor);
// const {courseinstructor: instructor}= course
// console.log(instructor);

//API = application programmin interface
//JSON - use json formater - tree
// {
//     "name":"vedant",
//     "coursename":"js",
//     "price":"free"
// }

//array format too
// [
//     {},
//     {
//     }
// ]

//looping obj
const myobj={
    js:"javascript",
    cpp:"c plus plus",
    rb:"ruby",
    swift:"swift by apple"
}
for (const key in myobj) {
    console.log(`${key} shortcut is for ${myobj[key]}`);
}

const lang = ["cpp","java","js","ruby","swift","py"]
for (const key in lang) {
    console.log(lang[key]);
    
    
}