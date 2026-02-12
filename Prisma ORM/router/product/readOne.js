const express = require(`express`);
const {PrismaClient} = require(`@prisma/client`);

const router = express.Router();
const prisma = new PrismaClient();

router.post(`/product/readOne/:id`, async (req,res)=>{
    try {
        const productId = parseInt(req.params.id)

        const product = await prisma.product.findUnique({
            where :{id:productId},
        });

        if (!product) {
            res.status(404).json({data:null,message:`Data not found`})
        }
        res.send({data:product,message: ` Product list fetched successfully!`})
    } catch (err) {
        res.status(400).json({message:` Error fetching product list`,error:err})
    }
})

module.exports = router;