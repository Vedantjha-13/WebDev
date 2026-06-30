//date mdn is important and read it again
// it is object in nature
//constructor
// date() ==> current date and time when used as funtion buut when used as constructor it returns the new date.

//Date.now() returns the numeric valur of corresponding current time

// Date.parse()parses a representation of a date and returns the number of milliseconds

// //date.UTc() 
//  let mydate = new Date();
//  console.log(mydate.toString()); better to read and gives the universal time
//  console.log(mydate.toDateString()); day month date yr
//  console.log(mydate.toLocaleDateString()); 
//  console.log(mydate.toLocaleString()); date/month./yr time pm/am
//  console.log(mydate.toJSON());

// let mycreateddate = new Date('2003-03-13T18:45:00');
// console.log(mycreateddate.toString());
// let createddate = new Date('2003-03-13');
// console.log(createddate.toLocaleString());


// interview question how to compare 2 dates we compare them by having them in miliseconds

// let newdate= new Date('2003-03-13');
// .now() gives time in miliseconds
// console.log(newdate.getTime()); gives time in milisecond comapring 2 values 
// console.log(Math.floor(Date.now()/1000));


// let newdate = new Date();
// // console.log(newdate);
// // console.log(newdate.getMonth()+1); gives month
// // console.log(newdate.getDay()); gives day

// console.log(newdate.toLocaleString('default',{
//     weekday:"long"
// }));




 
let newdate= new Date('2003-03-13');
console.log(newdate);
console.log(newdate.toString());
 