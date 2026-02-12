// async function asyncfunction(){
//     try {
//         let response = await new Promise((resolve,reject) => {
//             setTimeout(() => {
//                 resolve("Operation Successful!");
                
//             },2000);
//         });
//         console.log(response);
//     }
//     catch(error){
//         console.log(error);
        
//     }
// }
// asyncfunction();

// async function asyncfunctionwithError(){
//     try {
//         let response = await new Promise((resolve,reject) => {
//             setTimeout(() => {
//                reject("Error Occurred!");
//             },2000);
//         });
//     }
//     catch(error){
//         console.log(error);
        
//     }
// }
// asyncfunctionwithError();


// async function asyncfunction(){
//     return "Welcome to Gloud Acdemy"
// }
// asyncfunction().then((value) => {
//     console.log(value);
    
// })

// async function asyncfunction1(){
//     return "Welcome to Gloud Acdemy"
// }
// asyncfunction1().then((value) => {
//     console.log(value);
    
// })

// async function asyncfunction4() {
//     throw new Error("Something went wrong!");
// }

// asyncfunction1()
//     .then((value) => console.log(value))
//     .catch((error) => console.error(error.message));


//parallel execution    

async function asyncfunction2(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Function 1 completed")
        }, 2000);
    });
}
async function asyncfunction3(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Function 2 completed")
        }, 3000);
    });
}
async function main(){
    let [result1, result2] = await Promise.all([asyncfunction2(),asyncfunction3()]);
    // let result1 = await Promise.all([asyncfunction2()])
    // let result2 = await Promise.all([asyncfunction3()])
    console.log(result1);
    console.log(result2); 
}
main();


async function geet() {
    try {
        let user = await new Promise((resolve, reject) => {
            setTimeout(() => {
                // const success = true;

                if (0 == `0`) {
                    resolve(`Success`)
                } else {
                    reject(`Error`)
                }
            }, 2000);            
        })
        console.log(user);
        
    } catch (error) {
        console.log(`Error`);
        
    }
};
geet();