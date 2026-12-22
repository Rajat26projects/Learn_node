class student{
  constructor(id, Name){
    this.id=id;
    this.name=Name;
  }
  showStudent(){
console.log("Id of student is:",this.id);
console.log("Name of Student is:",this.name);
  }
};
  class Teacher extends student{
constructor(Tid, Tname, id, Name){
  super(id,Name);
  this.Tid=Tid;
  this.Tname=Tname;
  }
  showTeacher(){
    console.log("Teacher Id is:",this.Tid);
    console.log("Teacher Name is:",this.Tname);
    this.showStudent();
  }
};

const t1=new Teacher(1001,"Ram Sharma",101,"Rajat Agrawal");
t1.showTeacher();