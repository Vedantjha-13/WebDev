const http = require('http');

const server = http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('welcome to the homepage')
    }
// console.log(req)
// res.write('hello vedant')
// res.end()
    if(req.url==='/about'){
        res.end('this is the short history')
    }
   res.end(`
    <h1>OOPS</h1>
    <p>we cant seem to find this page</p>   
<a href="/">back home</a>  `) 
})


server.listen(5000)