const express = require(`express`);
const mongoose = require(`mongoose`);
const dbconnect = require(`./config/dbconnect`);

const profileCreate = require(`./routes/profileCreate`);
const profileread = require(`./routes/profileRead`);
const profilereadone = require(`./routes/profileReadOne`)
const profileupdate = require(`./routes/profileUpdate`)
const profiledelete = require(`./routes/profileDelete`)

const app = express();

app.use(express.json());

dbconnect()

app.use(`/api`,profileCreate)
app.use(`/api`, profileread)
app.use(`/api`, profilereadone)
app.use(`/api`,profileupdate)
app.use(`/api1`, profiledelete);

app.listen(3000,()=>{
    console.log(`Server is running on port 3000`);
    
})