const express = require(`express`);
const cors = require(`cors`);
const Productcreate = require(`./router/product/create`);
const Productread = require(`./router/product/readAll`);
const readOne = require(`./router/product/readOne`);
const update = require(`./router/product/update`);
const deleteproduct = require(`./router/product/delete`)

const app = express();
app.use(express.json())
app.use(cors())

app.use(`/api`, Productcreate);
app.use(`/api`,Productread);
app.use(`/api`,readOne);
app.use(`/api`,update);
app.use(`/api`,deleteproduct)

app.listen(3000,()=>{
    console.log(`Server is running on port 3000`);
});