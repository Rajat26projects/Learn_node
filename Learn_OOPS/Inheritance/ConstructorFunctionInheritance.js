function User(Name){
  this.name=Name;
}

User.prototype.show=function(){
  console.log(`user name is ${this.name}`);
}

function Customer(Id,Name){
  this.id=Id;
  User.call(this,Name);
}

Customer.prototype=Object.create(User.prototype);


//createn new object
const info=new Customer(1001,"John Methuee");
info.show();