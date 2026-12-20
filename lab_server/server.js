// const http=require('http');
// const fs=require('fs');
// const path=require('path');
// const PORT=2031;

// const server=http.createServer((req,res)=>{
//   if(req.method=="GET"){
// if(req.url=="/home"){
//   const filePath=path.join(__dirname,"./home.html")
 
//   fs.readFile(filePath,'utf8',(err,data)=>{
//     if(err){
//           res.writeHead(500,{"Content-type":"text/html"});
//           res.end("Internal server error");
//         }else{
//           res.writeHead(200,{"Content-Type":"text/html"});
//           res.end(data);
//         }
//   });
// }
// // else if(req.url=="/About"){
// //   res.writeHead(200,{"Content-Type":"text/html"});
// //   res.end('<h1>This is about page </h1>');
// // }
// // else if(req.url=="/services"){
// //   res.writeHead(200,{"Content-Type":"text/html"});
// //   res.end(`<h2>This is services page</h2>`);
// // }
//      }else {
//     res.writeHead(404, {"Content-Type": "text/html"});
//     res.end("Page Not Found");
// }
// })

// server.listen(PORT,'127.0.0.1',()=>{
// console.log(`server is working at http://localhost:${PORT}`);
// })

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 2031;

const server = http.createServer((req, res) => {

    if (req.method == "GET") {

        if (req.url == "/home") {

            const filePath = path.join(__dirname, "./home.html");

            fs.readFile(filePath, 'utf-8', (err, data) => {

                if (err) {
                    res.writeHead(500, {"Content-Type": "text/html"});
                    res.end("Internal server error");
                }
                else {
                    res.writeHead(200, {"Content-Type": "text/html"});
                    res.end(data);
                }

            });

        }
        else {
            res.writeHead(404, {"Content-Type": "text/html"});
            res.end("Page Not Found");
        }

    }
    else {
        res.writeHead(405, {"Content-Type": "text/html"});
        res.end("Method Not Allowed");
    }

});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is working at http://localhost:${PORT}`);
});