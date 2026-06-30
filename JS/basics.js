// let accountEmail = "vedant@google.com";
// const accountId = 134567;
// var accountPassword = "Vedant1234";
// accountCity = "Pune";
// console.table([accountEmail, accountId, accountPassword, accountCity]);

/*
dont use var as far as possible because of block scoped issues
*/
 //"use strict"

/* data types
int
bigint
boolean
null = said to be object but also standalone type
undefined = undefined type
float
string
symbol => unique
object

typeof
number = number
string = string
null = objct
undefined = undefined 
object = object
function function
console.log(typeof age);

type of  undefined is undefined and type of null is object

conversion 
from string to number:-

let score = "33abvcf"
 console.log( typeof score);
 console.log(typeof(score));
let valueinput = Number(score)
 
console.log(typeof valueinput);
console.log(valueinput);
o/p string string number NaN

let score = null

console.log(typeof score);
console.log(Number(score));
 

"33"= 33
"33abvf" = NaN
true = 1
false = 0

let isloggedin = 1
let booleanisloggedin = Boolean(isloggedin);
console.log(booleanisloggedin);

in bool
1 = true 
0 = false
""= fasle
"vedant" = true

TO STRINGS
33 = "33"
*/

// ********operations**********
/*
console.log("1"+2) 12 
console.log(1+"2") 12
console.log("1"+2+2) 122
console.log(1+2+"2") 32
console.log(string+number) = string exmaple ("1" + 2+2) = 122
console.log(number+string) = string (1+2+"2") = 32

DATATYPE WHICH COMES FIRST THE REST IS TREATED IN TEH SAME DATATYPE

console.log(+true) =1
console.log(+""); = 1

COMPARISON
/*
console.log("2">1);
console.log("02">1);
console.log(null>0); false
console.log(null==0); false
console.log(null>=0); true
 COMAPRSION (> < <= >=) CONVERT NULL TO A NUMBER AND TREAT IS AS 0 

 FOR UNDEFINED THE VALUE WILL REMAIN FALSE

 STRICT CHECK ===
 CHECK THE DATATTYPE AND ITS VALUE TOO
 */

/*
PRIMITIVE DATA TYPE = CALL BY VALUE
CHANGES IN COPY
7 = STING, NUMBER, BOOL, NULL, UNDEFINED , SYMBOL, BIGINT
cosnt id = Symbol('123')
const anotherid = Symbol('123')

JS IS DYNAMICALLY TYPED MEANS THE VARIABLE ARE ASSIGNED DUING THE RUN TIME

REFERNECE TYPE / NON PRIMITIVE 
ARRAYS, OBJECTS , FUNCTIONS

const hero = ["ironeman", "captainamerica", "nightwing"]

let obj = {
name: RDJ}

const function = function(){
console.log("hello");}
*/

/*
stack (primitive) gives copy org value changes will occue to copy not the org value

let name = "vedant";
let anothername = name;
anothername = "koshik";
console.log(name);
console.log(anothername)
 op 
 vedant
 koshik

heap(non primitive) gives refernce of org value changes will occur to org value

let user1 ={
email : "vedant@gmail.com",
upiid : "upi@123"
}

let user2 = user1 //will get the value of ref of user1 value
user2.email = "jah@123"

console.log(user1.email);
console.log(user2.email);
 op = jah@123
      jah@123
*/

