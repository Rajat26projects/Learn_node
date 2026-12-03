const fs=require('fs');
const path=require('path');

const filePath=path.join(__dirname,"data.txt");
fs.writeFileSync(filePath,"write fileSync function");

console.log("Data written Successfully in data.txt using writeFileSync function");