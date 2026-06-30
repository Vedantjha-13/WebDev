fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>console.log(error))

//fetch() provides interface for fetching resources from the network . returning a promise which is fulfilled once the response is available.

//A fetch () only rejects when a network error is encountered (usually because of permission issue or similar). A fetch() promise does no reject on http errors (404, etc.). Instead a then() handler must check the resoonse.ok and /or response.status properties. 
//there is a special call queue which is called as micro task queue or priority queue

//response =fetch('something')

//fetch -> reserving data in variable or memory : on fulfilled[] on regjection[]
//      -> web browser/ node -> netwrok request