// let original = {
//     name : "Seetha",
//     Dept: "IT Engineering",
//     age: 20,
//     color: "Lavender",
//     Address: {
//         city:"TVL"
//     }
// }

// let Copyobject = {...original}

// Copyobject = JSON.parse(JSON.stringify(original))

// Copyobject.name = "Suki"
// Copyobject.Address.city = "Chinnai"

// console.log("Copyobject",Copyobject);
// console.log("Original",original);

let original = {
    name : "Seetha",
    Dept: "IT Engineering",
    age: 20,
    color: "Lavender",
    Address: {
        city:"TVL"
    }
}
let newobject = Object.create(original)

console.log("Original",original);

console.log("NewObject", newobject,newobject.name);
console.log("Checking proerty",original.hasOwnProperty("name"));

// let original = {
//     name : "Seetha",
//     Dept: "IT Engineering",
//     age: 20,
//     color: "Lavender",
//     Address: {
//         city:"TVL"
//     }
// }

// // Object.freeze(original)
// Object.seal(original)

// original.name = `Suki`
// original.NewProperty = `New Value`

// console.log("Orginal", original);

