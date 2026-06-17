const http = require('http');

const server = http.createServer((req,res)=>{
    res.end("welcome to server");
})

server.listen(8000,() =>{
    console.log("Server is running on port 8000");
});