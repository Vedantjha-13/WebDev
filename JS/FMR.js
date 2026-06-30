// const mynum =[1,2,3,4,5,6,7,8,9,10]
// const newnum=mynum.filter((num)=>num>4)
// console.log(newnum);
//in fliter we have to give condition to the arrow function the one which satisfy the condition are returned
//if scope is ued in arrow function return should be done explicity

//const userbooks= books.filter((bk)=>bk.genre==="history")
//console.log(userbooks)
//const historybook = book.filter((book)=>{return book.publish>= 2000 && bk.genre ==="history"})


///++++++++++++  map +++++++++++++++++++=//
//it returns the value automatically.. if scope defined explicitly return the value
// const num = [1,2,3,4,5,6,7,8,9]
// const newnum =num.map((n)=>n+10)
// console.log(newnum);
 
//chaining 

// const newnum = num.map((n)=>n*10).map((n)=>n+10)
// console.log(newnum);


//++++++++++++++++ reudce +++++++++++++++//


const nums=[1,2,3]
// const newnum= nums.reduce(function (acc,currval){
//     console.log(`acc ${acc} and currval ${currval}`)
//     return currval+acc
// },0)

const mynum= nums.reduce((acc,curr)=>acc+curr,0)
console.log(mynum);


const shoppingcart=[
    {
        itemname:"js course",
        price:2999
    },
    {

        itemname: "webd",
        price:12999
    }
]
const pricetopay = shoppingcart.reduce((acc,item)=>acc+item.price,0)
console.log(pricetopay);
