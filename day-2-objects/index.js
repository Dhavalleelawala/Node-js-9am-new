import http from "http";

const port = 8081;

const requestHandler = (req,res)=>{
    res.end("Hello Node js Developers.");
}

const server = http.createServer(requestHandler);

server.listen(port,(err)=>{
    if(err){
        console.log(err.message);
        
    }else{
        console.log("server start on "+port);
        
    }
})