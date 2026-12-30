//import modules
const htttp=require('http');
const fs=require('fs');
const path=require('path');

const PORT=3090;
const hostName="localhost";

const server=htttp.createServer((req,res)=>{
  if(req.method=="GET"){
    if(req.url=="/"){
      const filePath=path.join(__dirname,"./Home.txt");
      fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
          res.writeHead(404,{"content-type":"text/plain"});
          res.end("Internal server error");
        }else{
          res.writeHead(200,{"content-Type":"text/plain"});
          res.end(data);
        }
    })
  }

  else if(req.url=="/about"){
    const filePath=path.join(__dirname,"./About.html");
    fs.readFile(filePath,'utf-8',(err,data)=>{
      if(err){
        res.writeHead(404,{"Content-Type":"text/html"});
        res.end("<h1>Internal Server Error</h1>");
      }else{
        res.writeHead(200,{"Content-Type":"text/html"});
        res.end(data);
      }
    })
  }

  else if(req.url=="/services"){
    const filePath=path.join(__dirname,"./services.json");
    fs.readFile(filePath,'utf-8',(err,data)=>{
if(err){
  res.writeHead(404,{"Content-Type":"application/json"});
  res.end({responceCode:404,message:"Internal server error"});
}
else{
  res.writeHead(200,{"Content-Type":"application/json"});
  res.end(data);
}
    })
  }
  }
});

server.listen(PORT, hostName,()=>{
  console.log(`server is working on http://${hostName}:${PORT}`);
})