const mongoose = require(`mongoose`);

const dbconnect = async () =>{
    try {
        await mongoose.connect(`mongodb://localhost:27017/NewDataBase`);
        console.log(`Connected to mongoDB Successfully`);
    }catch {
        console.log(`Error connecting to mongoDB :`, err);   
    }
};
dbconnect()
module.exports = dbconnect;