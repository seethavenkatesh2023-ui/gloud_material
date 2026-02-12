const express = require(`express`);
const { PrismaClient } = require(`@prisma/client`);

const router = express.Router();
const prisma = new PrismaClient();

router.post(`/product/create`, async (req, res) => {
    try {
        // console.log("11111111111111",req.body);

        const { productName, price } = req.body;

        if (!productName || price === undefined) {
            throw { status: 422, message: ` Required fields are missing` };
        }

        const newStudent = await prisma.product.create({
            data: req.body,

        });

        // console.log("22222222222",req.body);

        console.log({ data: newStudent, message: `Porduct created successfully!` });

        res.send({ data: newStudent, message: `Porduct created successfully!` });

    } catch (err) {
        res.status(err.status || 400).json({ message: `Error creating product`, error: err })
    }
})

module.exports = router;