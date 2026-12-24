class Product{
  constructor(Id,name,price){
    this.id=Id;
    this.name=name;
    this.price=price
  }

  showProductDetails(){
    console.log("--------Product Details-----------");
    console.log("id:",this.id);
    console.log("Name:",this.name);
    console.log("Price:",this.price);
    console.log("\n");
  }
}
//Default constructor
let p0=new Product();
p0.showProductDetails();

let p1=new Product(1001, "Maruti 800" , 982143);
p1.showProductDetails();

//Array destructuring
let [p2,p3]=[new Product(1002, "Lamborgini", 12354614), new Product(1003, "Ferrari", 5421367)];
p2.showProductDetails();
p3.showProductDetails();

//Object Destructuring
let {p4,p5}={p4:new Product(1004, "Innova", 432189), p5:new Product(1005, "Bolero", 126743)};
p4.showProductDetails();
p5.showProductDetails();

//Copy constructor
p6=p5;
p6.showProductDetails();