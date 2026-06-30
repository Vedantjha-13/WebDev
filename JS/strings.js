// strings 
// const name = "Vedant";
// const repocount = 40;
// console.log(`hello my name is ${name} and my repo count is ${repocount}`);


const game = new String('far-cry-six');
// key value pair
console.log(game);
// console.log(game.length); gives the value of string
// console.log(game[0]); access the key value 
// console.log(game.toUpperCase());
// console.log(game.toUpperCase());
// console.log(game.toLocaleUpperCase());
// console.log(game.toLocaleLowerCase());
// console.log(game.charAt(6)); to know the character at which the index is
// console.log(game.indexof('s')); to know the index at which char is
// console.log(game.__proto__); 
//console.log(game.subtring(staring index, ending index))
const newString = game.substring(0,4);
console.log(newString);
// cant use negvalue as it converts the neg index value to 0
const anotherstring = game.slice(0,4);
console.log(anotherstring);
// can use neg value as it uses the neg value of index and starts giving result from the end

const newStringone = "          vedant            ";
console.log(newStringone.trim());
// removes the spaces syntax trim start and trim end

const url = "https://asdj.com/asd%20kjh"
console.log(url.replace('%20','-'));

console.log(url.includes('kjh'));

console.log(url.split('-'))