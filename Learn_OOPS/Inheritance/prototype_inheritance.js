let data={
  name:"Ram Sharma",
  Age:29,
  show(){
    return "This is data object function";
  }
}
//Prototype Inheritance
let newData=Object.create(data);

console.log(data.show());
console.log(data);

console.log(newData.show());
console.log(newData);