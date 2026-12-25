class Student{
  constructor(id,Name){
    this.id=id;
    this.name=Name;
  }
   showStudents(){
    console.log(`student id is : ${this.id}`);
    console.log(`Name of student is : ${this.name}`);
  }
};

class Teacher extends Student{
  constructor(Tid, Tname, sid, sName){
    super(sid,sName);
    this.Tid=Tid;
    this.Tname=Tname;
  }
  showTeacherInfo(){
    console.log(`Teacher id is : ${this.Tid}`);
    console.log(`Teacher Name is : ${this.Tname}`);
    this.showStudents();
  }
}

//Creating class object
const t=new Teacher(1001, "Ram Sharma", 6532, "Rajat Agrawal");
t.showTeacherInfo();