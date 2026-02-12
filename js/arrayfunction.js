
// let number5 = [,12,3,4,5];

// //1 double each number
// let double = number5.map(num => num * 2);
// console.log(`Double :`, double);

// //2.Add index to each number

// let withIndex = number5.map((num,index)=> `${index}: ${num} `);
// console.log(`With Index:`, withIndex);

// //3 . format user object
// let user = [
//     {name : `Seetha`,age : 20},
//     {name : `Suki`,age : 20},
//     {name : `Alan`,age : 25},
// ];

// let userDescriptions = user.map(user => `${user.name}is ${user.age} years old`);
// console.log(`User Description:`,userDescriptions);

//filter
let number4 = [1,2,3,4,5,,1,2,3,4,5,2,4,5,6,7,6,7,8,]

let evennumber1 = number4.filter(num => num === 2);
let oddnumber1 = number4.filter(num => num === 8);
let nullnumber1 = number4.filter(num => num === 9);

console.log(evennumber1);
console.log(oddnumber1);
console.log(nullnumber1);

// //find
// let number3 = [1,2,3,4,5,,1,2,3,4,5,2,4,5,6,7,6,7,8,]

// let evennumber = number3.find(num => num === 2);
// let oddnumber = number3.find(num => num === 8);
// let nullnumber = number3.find(num => num === 9);

// console.log(evennumber);
// console.log(oddnumber);
// console.log(nullnumber);

// //Reduce
// const number2 = [10,20,30,40,50];

// const addition = number2.reduce((acc,curr) => acc + curr,0);

// const subtraction = number2.reduce((acc,curr) => acc - curr);

// const multiplication = number2.reduce((acc,curr) => acc * curr,1);

// const division = number2.reduce((acc,curr) => acc / curr);

// console.log(`Addition:`, addition);
// console.log(`Subtraction:`, subtraction);
// console.log(`Multiplication:`, multiplication);
// console.log(`Divisio:`, division);

// // sort

// const number = [30,10,40,20];


// const sortnumber = number.sort((a,b) => a - b);

// console.log(sortnumber);

// const number1 = [30,10,40,20];

// const sortnumber1 = number1.sort((a,b) => a + b);

// console.log(sortnumber1);

// //reverse

// const text = `Hello World`;

// const splittext = text.split("");

// console.log(splittext);


// const letters = [`Hello, World`];

// const joinedtext = letters.join("");

// console.log(joinedtext);



// const original = `Hello World`;

// const reversed = original.split("").reverse().join(``);

// console.log(`Original String`,original);
// console.log(`Reversed String`,reversed);


// const data1 = [10,20,30,40,50];
// const data2 = `Hello`;

// console.log(Array.isArray(data1));
// console.log(Array.isArray(data2));

// const course = [`java`,`python`, `javascript`]

// console.log(course.includes(`java`));

// console.log(course.includes(`c++`));
