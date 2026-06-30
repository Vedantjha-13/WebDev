//  const myarr=[0,1,2,3,4,5,'hello',true];

// const newarr= new Array(1,2,3,4,);
// console.log(myarr[0]);


//array methods 
// const myarr = new Array(1,2,3,4,5,6);
// myarr.push(7);
// console.log(myarr); 
// myarr.pop();
// console.log(myarr);
// myarr.unshift(9);
// console.log(myarr); // adding in the first index
// myarr.shift(9);
// console.log(myarr); // removing from the first index
// console.log(myarr.includes(9)); // is it there
// console.log(myarr.indexOf(3)); // what is the index

// const newarr = myarr.join()
// console.log(myarr);
// console.log(newarr);

// //spilce and slice

// console.log("A", newarr);

// const myn1 = newarr.slice(1,3);
// console.log(myn1); // op = 1,2
// console.log(newarr);  //op = org array

// const myn2 = newarr.splice(1,3);
// console.log(newarr); OP = 1,2,3
//console.log(myn2); op = 4,5,6


// Arrary 2

// const marvel =["ironmam", "thor", "hulk"];
// const dc = ["batman", "superman" , "flash"];
// const heros = [...dc,...marvel];
// console.log(heros);  

//if there are array inside another array to a n depth then we use .flat(infinity)  it spreads up the array upto the depth

//to check if something is array or nt use = .isarray()
// to make something as array  = .from() and .of()


//looping in array

//FOR OF

// ["","",""]
// [{},{},{}]

// const arr = [1,2,3,4,5]
// for (const num of arr){
//     console.log(num);
    
// }

// const greetings = "hello world!"
// for(const greet of greetings){
//      console.log(`each char is ${greet}`);
     
// }

//Maps object which holds key-value pair and remembers the org insertion order of the key.Any value (onj or primitive value ) may be used as either key or value                    
//value are unique are in same order
const map = new Map()
map.set('IN','India')
map.set('UN','united state of america')
map.set('fr','france')
console.log(map);

for (const [key,value]of map) {
    console.log(key, value);
    
}

const myobj={
    'game1':'nfs',
    'game2':'spiderman'
}
// for (const [key,value] of myobj) {
//     console.log(myobj);
    
// }

