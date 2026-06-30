// function yo(){
//     console.log(`hello`)
// }

// yo();

// function addtwonum(num1, num2) { // here num1 and num2 are parameter
//     console.log(num1+num2);
// }

// addtwonum(3,4); // here 3 and 4 are arguments if the given argument are of different datatype we havve to check it


// saving the function into a variable
 
// function addtwonum(num1, num2) {
//     let result = num1 + num2
//       console.log("vedant")
//     return result 
  
// }
// // const result = addtwonum(3,5);
// // console.log("result:", result);

// function addtwonum(num1, num2) {
//     // let result = num1 + num2
//     //   console.log("vedant")
//     return num1+num2
  
// }
// const result = addtwonum(3,5);
// console.log("result:", result);


// function login(username="sam"){ // default pararmeter passed
//     if(username === undefined){
//         console.log("please enter a username")
//         return
//     }
//     return `${username} just logged in`
// }
// console.log(login("vedant"))//if arg passed it will overwrite the default parameter
// console.log(login("vedant"))
// console.log(login())//undefined


// passing different form of parameter var, obj and array
function  calculatecartprice(valu1,valu2,...num1){ // hrere ... is rest operator
    return num1

}
console.log(calculatecartprice(200,300,400,500,600))

const user ={
    username:"ved",
    price: 200
}

function handleobject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

//handleobj(user)
handleobject({
    username:"sam",
    price: 300,
})

const myNewArray = [200,400,100,600]

function returnSecondValue(getarray){
    return getarray[1]
}

console.log(returnSecondValue(myNewArray));