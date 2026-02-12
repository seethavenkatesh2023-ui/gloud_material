const originalNumber = [1,2,3];

const extendedNumber = [...originalNumber,4,5];

console.log("Extended Number:", extendedNumber);

const combinedNumber  = [...originalNumber,...extendedNumber];

console.log("Combined Number:", combinedNumber)

const user = { name : "Seetha", age : 20 };

const updatedUserCity = { ...user, city : "Tirunelveli"};

console.log (updatedUserCity);

const updatedUserAdddress = { Area : "Junction", pincode: 627001}

const combinedUserDetails = {...updatedUserCity,...updatedUserAdddress}

console.log(combinedUserDetails)

//Rest operators

function createUser(name,age,...hobbies)
{
    return{
        name   :name,
        age    :age,
        hobbies:hobbies
        
    };
}
let User = createUser("Seetha", 20,"Reading", "Traveling","Gaming");

console.log(User);

const [first,...rest] = [10,20,30,40];

console.log(first);

console.log(rest);

