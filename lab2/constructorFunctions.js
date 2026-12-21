function user(name){
  this.name=name;
}
user.prototype.show=function(){
console.log("The Name is:",this.name);
}

function customer(id ,name){
  this.id=id;
  user.call(this,name);
}

customer.prototype=Object.create(user.prototype);

//create object
const info=new customer(1001,"Rajat");
info.show();
