let obj1 = {
    name: "Seetha",
    Dept: "IT Engineering"
}
let obj2 = {
    age: 20,
    color: "Lavender"
}

const Keys = Object.keys(obj1,obj2)
const Values = Object.values(obj1)
const Entries = Object.entries(obj1)

const Assign = Object.assign(obj1,obj2)

const restoperators = ({...obj1,...obj2,"Addres":"Tvl"})

console.log("Keys",Keys);
console.log("Values",Values);
console.log("Entries",Entries);
console.log("Assign",Assign);
console.log("Restoperators",restoperators);




