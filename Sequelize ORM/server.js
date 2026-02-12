const express = require(`express`);
const createUser = require(`./routes/createuser`);
const sequelize = require("./config/dbconnect"); 
const readallUser = require(`./routes/readalluser`);
const readoneUser = require(`./routes/readoneuser`);
const updateUser = require(`./routes/updateuser`);
const deleteUser = require(`./routes/delecteuser`)

const app = express();

app.use(express.json());

app.use(`/api`, createUser);
app.use(`/api1`, readallUser);
app.use(`/api2`,readoneUser);
app.use(`/api3`,updateUser);
app.use(`/api4`,deleteUser)

sequelize.sync()
  .then(()=>{
    console.log(`Connection has been established successfully.`);
    
  })
  .catch((err)=>{
    console.erroe(`Failed to sync database:`,err);
  });
   
app.listen(3000,()=>{
    console.log(`Server is running on port 3000`);  
});