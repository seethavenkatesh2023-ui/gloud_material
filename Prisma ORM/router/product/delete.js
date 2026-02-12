const express = require(`express`);
const {PrismaClient} = require(`@prisma/client`);

const router = express.Router();
const prisma = new PrismaClient();


router.delete(`/product/delete/:id`,async (req,res)=>{
    try {
        const productId = parseInt(req.params.id);

        const existingProduct = await prisma.product.findUnique({
            where:{id:productId}
        })

        if (!existingProduct) {
            return res.status(404).json({message: `Product no found`})
        }

        await prisma.product.delete({
            where:{id:productId}
        })

        res.json({message: ` Product deleted successfully!`})
    } catch (err) {
        res.status(400).json({message:`Error deleting product`,error:err})
    }
})

module.exports = router;