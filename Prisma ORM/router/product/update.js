const express = require(`express`);
const {PrismaClient} = require(`@prisma/client`);

const router = express.Router();
const  prisma = new PrismaClient();

router.patch(`/product/update/:id`, async (req,res)=>{
    try {
        const {filter, fields } = req.body;

        if (!filter || !fields) {
            return res.status(422).json({data:null,message:`Filter amd fields are required to ubdte product`})
        }

        const product = await prisma.product.findUnique({
            where :filter,
        });

        if (!product) {
            res.status(404).json({data:null,message:`Product not found with given filter`})
        }

        const updteProduct = await prisma.product.update({
            where:{id:req.body.filter.id},
            data :req.body.fields,
        });
        res.send({data:updteProduct,message: ` Product updated successfully!`})
    } catch (err) {
        res.status(400).json({message:`Error updating product`,error:err})
    }
})

module.exports =  router;