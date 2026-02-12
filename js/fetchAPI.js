fetch("https://jsonplaceholder.typicode.com/todos/1")
   .then((response) => {
    if (response.ok) {
        return response.json();
    }
    else{
        throw new Error("Failed to fetch data")
    }
   })
   .then((data)=> console.log(data))
   .catch((error)=> {
    console.error("Error occurred:",error)
   })