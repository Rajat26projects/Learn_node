let fs=require('fs');
let path=require('path');

const filePath=path.join(__dirname,"data.txt");
let d=fs.readFileSync(filePath,"utf-8")
console.log("Printing data using FileSync from data.txt");
  console.log(d);

