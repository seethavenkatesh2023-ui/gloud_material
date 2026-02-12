
let user = {name: "Bob", age:30}
console.log ("Refrence object", user)

let number = [1,2,3]
console.log ("reference Array",number)

let greet = function(){
    return "Hello, world!"
}
console.log("reference Function:", greet())

function vivo()
{
    console.log("This is tha vivo phone")
}
 vivo()

 var a = 5
 var b = 10
 console.log(a+b)

 function add(){
    console.log (a+b)
 }

 add()
 var factorActor = "siva"
 var factorPlayer = "Dhoni"
 var factorMovie = "Salaar"

 function factor()
 {
    console.log("factorActor  :"+factorActor)
    console.log("factorPlayer :",factorPlayer)   
    console.log("factorMovie  :",factorMovie)    
 } 
 factor()

function area(lenght,breath)
{
    console.log(lenght*breath)
}
area(500,300)

function myname()
{
    return"Seetha"
}

var a = myname()
console.log(a)