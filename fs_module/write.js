// const fs=require('fs');
// fs.writeFile('data.txt','write file function','utf-8',(err)=>{
//   if(err){
//     console.log(err);
//   }else{
// console.log("data stored successfully");
//   }
// })
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.txt');

fs.writeFile(filePath, 'write file function', 'utf-8', (err) => {
    if(err){
        console.log(err);
    } else {
        console.log("data stored successfully using writeFile function");
    }
});