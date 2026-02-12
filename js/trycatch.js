// function addTwoNumber(number1,number2) {
//     try {
//         let addTwoNumber = number1 + number2
//         if ( addTwoNumber > 2){
//             throw new Error("Number Cannot be greater than 2")
//         }
//         else{
//             return addTwoNumber
//         }
//     }
//     catch(error) {
//         console.log("Error you got :", error);
        
//     }
// }
// const output = addTwoNumber(1,0)
// console.log("Output for the function :", output);

//objuct

// 

try{
    let result = riskyFunction();
}
catch(error){
    console.log("Error occurred :"+ error.message);
    
}

try{
    let result = riskyFunction();
}
catch(error){
    console.log("Error occurred :" + error.message );
    
}
finally{
    console.log("this will always run");
    
}

function validateAge(age) {
    if (age < 0) {
        throw new Error ("Age cannot be negative .");
    }
    return age;
}
try{
    validateAge(-1);
}
catch(error){
    console.log("caught an error:" + error.message);
}
