let data={
  name:"Rajat Agrawal",
  age:21,

  show(){
    console.log("This is Prototype Inheritance");
  }
}

let newData=Object.create(data);

console.log(data);
console.log(data.show());

console.log(newData);
console.log(newData.show());