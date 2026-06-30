// if(condition){

// }
// else if(condition2){

// }
// else{

// // }
// const userloggedin= true
// const debitcard = true
// const loggedingoogle = false
// const loggedinfacebook = true
// if(loggedingoogle && debitcard && 2==3){
//     console.log("buy course");
    
// }
// if(loggedingoogle || debitcard || 2==3){
//     console.log("ahem");
    
// }
// in nesting u can use logical operator
//const var = key
//switch case

// switch(key){
//     case val :
//         break;

//     default:
//         break;
// }


//truthy or falsy valur
const useremail = []
if(useremail){
    console.log("got user email")
}
else {
    console.log("dont have user email");
    
}

//falsy value
// false, -0, 0, Bigint 0n, "", undeifned, null,NaN
//truthy value
//"0", 'false', " ", [], {}, function(){}


if(useremail.length===0){
    console.log("array is empty");
    
}
const emptyonj ={}
if(Object.keys(emptyonj).length===0){
    console.log("obj is empty");
    
}
//ullsih coalsecing operator(??): null undefined
let val1
// val1 = 5 ?? 10
// val1 = null ?? 10
val1 = undefined ?? 10
console.log(val1);

//ternary op 
// condition? true : false

const icetea = 100
iceprice>=80 ? console.log("lessthan80") : console.log("morethan 80");


