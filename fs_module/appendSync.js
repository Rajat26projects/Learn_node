const fs=require('fs');
const path=require('path');

const filePath=path.join(__dirname,"data.txt");

// fs.appendFileappendFileSync("file name","conmtent");
setTimeout(()=>{console.log("test")},1000)
fs.appendFileSync(filePath,"\n Adding Data using AppendFileSync");