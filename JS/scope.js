// // var c =900
// // if (true){
// //     let a =10
// //     const b = 20
// //     var c = 30
// // }

// // console.log(a);
// // console.log(b);
// // console.log(c);

// function one(){
//     const username = "vedant"
//     function two(){
//         const website =" youtube"
//         console.log(username);
//     }
//     // console.log(website);
//     two();
// } 
// one();
// // only username will print when we will call two function while calling one wil give us the function of two which was in one()

// if (true){
//     const username = "vedant"
//     if(username==="vedant"){
//         const website = " youtube"
//         console.log(username+website);
//         }
//         // console.log(website);
        
// }
// // console.log(username);


//++++++++++++++++interesting+++++++++++++++++
console.log(addone(5));

function addone(num){
    return num +1 }

console.log(addtwo(5));

const addtwo = function(num){
    return num + 2
}
//cant print second one because of hoisting as we hold our function in variable