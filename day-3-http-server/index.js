import http from "http";
import fs from "fs";

const port = 8081;

const requestHandler = (req,res)=>{
    let filename = "";


    switch(req.url)
    {
        case '/':
            filename = "./index.html";
            break;
        case '/about':
            filename = "./about.html";
            break;
        default:
            filename = "./404.html";
    }

    fs.readFile(filename,(error,result)=>{
        if(error){
            return res.end(error.message);
        }else{
            return res.end(result);
        }
    })

}

const server = http.createServer(requestHandler);

server.listen(port,(error)=>{
    if(error){
        console.log(error.message);
        
    }else{
        console.log("server listen on "+port);
        
    }
})
