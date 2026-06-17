const http = require('http');

const port = 8000;

const server = http.createServer((req,res)=>{
   if(req.url ==='/'){
     res.end("welcome to home page");
   }
   else if (req.url ==='/about'){
    res.end("welcome to about page");
   }
   else if (req.url ==='/contact'){
    res.end("welcome to contact page");
   }
   else{
    res.end("404 Error, Page not found");
   }
})

server.listen(port,() =>{
    console.log(`Server is running on port ${port}`);
});