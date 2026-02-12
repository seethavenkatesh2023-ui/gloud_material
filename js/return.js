function calculateSquare(number){
    if(number < 0 ){
        return "Error: Negative number don't have real square roots.";
    }
    return number*number;
}
let result1 = calculateSquare(4);
console.log(result1);

let result2 = calculateSquare(-5);
console.log(result2);

