let promise = new Promise ((resolve,reject) => {
    //Asynchronous operation
    setTimeout(() => {
        if (Math.random()> 0.5) {
            resolve("Success!");
        }else{
            reject("Error!");
        }
        
    }, 1000);
});

//Handling the promise
promise
.then ((message)=> {
    console.log(message);//log the success message
    
})
.catch((error)=> {
    console.error(error);//log the error message
    
})

//Add finally
let promise1 = new Promise ((resolve,reject) => {
    //Asynchronous operation
    setTimeout(() => {
        if (Math.random()< 0.5) {
            resolve("Success!");
        }else{
            reject("Error!");
        }
        
    }, 2000);
});

//Handling the promise
promise1
.then ((message)=> {
    console.log(message);//log the success message
    
})
.catch((error)=> {
    console.error(error);//log the error message
    
})
.finally(()=>{
    console.log(`Promise settled`);
    
})

//Simulating a server fetch with a delay
function fetchData() {
    return new Promise ((resolve)=> {
        setTimeout(() => {
            resolve("Data fetched successfully!")
        }, 5000);
    })
    
}

//using async and await
async function getData() {
    console.log("Fetching data ...");

    let result = await fetchData();// wait for fetchData () to complete

    console.log(result);// Logs the resolved value from fetchData
    
}
//call the async function
getData();

function data() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`data success!`)
        }, 2000);
    })
}

async function user() {
    console.log(`User Data...`);

    let result1 = await data();

    console.log(result1);
}

user()