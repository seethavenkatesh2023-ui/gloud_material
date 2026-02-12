// function with parameters
function multiply(x,y) {
    return x * y; //returns the product of x and y
}
//calling the function
console.log(multiply(4,5));


// function without parameters

function greet(){
    return `Hello World!`;  //returns a greeting message
}
console.log(greet());


// function with return value
function findSquare(num) {
    return num * num
    
}
console.log(findSquare(6));

// function without  return value
function logMessage() {
    console.log(`This is a message.`);
    
}

logMessage()

// function expression (Anonymous,)
var greet = function (name){
    console.log(`Hello,${name}!`);
    
}
greet("World")

// function expression (Namde )
var greet = function greetFunction(name){
    console.log(`Hello,${name}!`);
    
}
greet("Suki,how are you")


