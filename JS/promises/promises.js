/*

PROMISE IS AN OBJECT REPRESENTING EVENTUAL COMPLETEION OR FAILURE OF AN ASYNCHNOROUS OPERATION.

Promises are used to handle asynchronous operations in JavaScript. They are easy to manage when dealing with multiple asynchronous operations where callbacks can create callback hell leading to unmanageable code. 

+++++Benefits of Promises" 

1-Improves Code Readability
2-Better handling of asynchronous operations
3-Better flow of control definition in asynchronous logic
4-Better Error Handling

+++A Promise has four states: 

1-fulfilled: Action related to the promise succeeded
2-rejected: Action related to the promise failed
3-pending: Promise is still pending i.e. not fulfilled or rejected yet
4-settled: Promise has fulfilled or rejected

Syntax:

var promise = new Promise(function(resolve, reject){
     //do something
});


not necessary to hold it in the variable
*/

const promise1= new Promise(function(resolve, reject){
    // do async task
    //db calls, cryptography ,network
    setTimeout(function(){
        console.log(`async task is done`);
        resolve();
    },1000)
})

promise1.then(function(){
    console.log(`promise consumed`);
})


new Promise(function(resolve, reject){
    setTimeout(function(){console.log("async task 2");
    resolve();
    },1000)
}).then(function(){console.log("async 2 is done")})

//Promises can be consumed by registering functions using .then and .catch methods.

// .then() method - 2 function as para : 1st function when promise is resolved and result is received 
// 2nd function if promise is rejected and an error is recived (optional)

//syntax of .then
// .then(function(){},function(){});

//.catch() method - one function as para
//promise rejection .catch(function(error){})

//passing the arguments to .then() method
const promise3 = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"vedant",email:"V@example.com"})
    },1000);
    })
    promise3.then(function(user){
        console.log(user);
    })


//avoiding callback hell
const promise4 = new Promise(function(resolve, reject){
setTimeout(function(){
 let error = false;
 if(!error){
    resolve({username:"goku",email:"goku@js.com"})
 }
 else{
    reject('ERROR: SOMETHING WENT WRONG')
 }
},1000)
})

promise4
.then(function(user){console.log(user);
    return user.username;
})
.then((username)=>{console.log(username);})
.catch(function(error){
    console.log(error);
})
.finally(()=>console.log("promise is either resolved or rejected"))


const promise5 = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({username:"lost", password:"in her"})
        }
        else{
            reject("ERROR:SOMETHING IS NOT RIGHT")
        }
    },1000)
})

// async function consumepromise5(){
//     const response = await promise5
//     console.log(response);
// }
// consumepromise5()

// when the error is true async and await wont be able to handle it
//so try async await for rejection with try and catch

async function consumepromise5(){
    try {
    const response = await promise5
    console.log(response);
    }catch (error){
        console.log(error);
    }
}
consumepromise5()



// async function getAllUser(){
//    try{ const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json()
//     console.log(data);}
//     catch(error){
//         console.log("E:",error);
//     }
// }
// getAllUser()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>console.log(error))

//fetch gives the promise which is then used by .then() and .catch() .catch()is used for error handling while the .then() is used for consuming the resolve function 