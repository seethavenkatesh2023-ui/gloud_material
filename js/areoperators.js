let a =5;
let b =10;

if(a < 3 || b < 20){
    console.log("At least one condition is true.")
}
else{
    console.log("Both conditions are false.")
}

//(false in both cases)
if(a < 3 || b > 20){
    console.log("At least one condition is true.")
}
else{
    console.log("Both conditions are false.")
}