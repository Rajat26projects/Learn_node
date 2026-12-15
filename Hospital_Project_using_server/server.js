const http=require('http');
const fs=require('fs');
const path=require('path');

const PORT=2121;
const hostName="localhost";
const server=http.createServer((req,res)=>{
  if(req.method=='GET'){
    if(req.url == "/" || req.url == "/home"){
      const filePath=path.join(__dirname,"./home.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    }
    else if(req.url=="/about"){
      const filePath=path.join(__dirname,"./about.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    }else if(req.url=="/appointment"){
      const filePath=path.join(__dirname,"./appointment.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    }
    else if(req.url=="/departments"){
      const filePath=path.join(__dirname,"./departments.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    }
     else if(req.url=="/doctors"){
      const filePath=path.join(__dirname,"./doctors.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    } else if(req.url=="/contact"){
      const filePath=path.join(__dirname,"./contact.html");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"Content-Type":"text/html"});
          res.end("<h1>Internal Server Error</h1>")
        }else{
          res.writeHead(200,{"Content-Type":"text/html"});
          res.end(data);
        }
      });
    }else{
  res.writeHead(404,{"Content-Type":"text/html"});
  res.end("<h1>Page Not Found</h1>");
}
  }else{
  res.writeHead(405,{"Content-Type":"text/html"});
  res.end("<h1>Method Not Allowed</h1>");
}
});

server.listen(PORT,hostName,()=>{
  console.log(`server is working on http://${hostName}:${PORT}`);
})
