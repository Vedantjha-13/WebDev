//this - current context ko represent krta hai ya baat krta hai 
const user ={
    username: " vedant",
    price:999,
    welcomemessage: function(){
        console.log(`${this.username},welcome to web`);
        console.log(this);// print everything here
        
    }
}
// user.welcomemessage() // vedant,welcome to web
// user.username="sam"
// user.welcomemessage() // sam,welcome to web
//as we changed the context so the printing value will also change

// console.log(this) // context refers to empty paranthesis as there is empty obj in the node env.
//in old time, we used to use js through brower , the engine which is used in browser to run js is  "WINDOW"

// function hero(){
//     console.log(this);
    
// }
// hero()//gives alot of stuff

// function hero(){
//     let username = "vedant"
//     console.log(this.username);
    
// } //undefined means cant use this in function

// this in  arrow
// const hero = ()=>{
//     let username = "vedant"
//     console.log(this);
    
// }
// hero()// {}

//arrow function
//() => {}

// const var = (num1 , num2) => (num1 + num2)

// const var = (num1, num2) => num1 + num2

//const var = (num1, num2) => ({username})

// using paranthesis can help in arrow funtion as well as using object u=in arrow function cause it gives the block