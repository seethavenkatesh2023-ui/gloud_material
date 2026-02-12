class Student {
    constructor(name,rollNo){
        this.name = name;
        this.rollNo = rollNo;
    }
    showDetailsWithThis(){
        console.log(`${this.name} has roll number ${this.rollNo}.`);
        
    }
    showDetailsWithoutThis(name, rollNo) {
        return `${name} has this roll number from constructor: ${this.rollNo}, and passed roll number: ${rollNo}.`;       
    }
}

let Student1 = new Student(`Seetha`, 1089);
let Student2 = new Student(`Suki`, 2089);

Student1.showDetailsWithThis();

console.log(Student2.showDetailsWithoutThis(`Nalan`,3089));

console.log(Student1.showDetailsWithThis(`Anu`,2026));
class User {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }
    geet(){
        console.log(`Name : ${this.name} and Age :${this.age}`);
        
    }
    withOutgeet(){
        return `Name :${this.name} and Age :${this.age} allredy use this age ${this.age} `;
    }
}

let geet1 = new User(`Seetha`,20);
let geet2 = new User(`Suki`, 25);

geet1.geet();

console.log(geet2.withOutgeet(`Anu`,25));

