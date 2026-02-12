var globalVar = "I am global";

function trstScope() {

    let localVar = "I am local";
    if(true){
        let blockVar = "I am block scoped";
        console.log(blockVar);
        console.log(globalVar)
    }
    
    console.log(localVar);
}

trstScope();
console.log(globalVar);

var rain = false

if(rain)
{
    console.log("take a unbrella")
}
else
{
    console.log("Enjoy the sunshine")
}

var finish = true
if(finish)
{
    console.log("Great Job!")

}
else
{
    console.log("Finish your homework before playing")
}

