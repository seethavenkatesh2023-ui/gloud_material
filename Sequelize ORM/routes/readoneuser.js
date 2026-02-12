const express = require(`express`);
const {User} = require(`../models/schema`);

const router = express.Router();

router.get(`/user/read/:id`, async (req,res)=>{
    try {
        const {id} = req.params;

        const user = await User.findOne({where: {id}})

        if (!user) {
            return res.status(404).json({message: `User not found`})
        }
        res.status(200).json({data: user,message: `User fetched successfully!`});
    } catch (err) {
        res.status(500).json({message: `Error fetching user`,error:err.message || err});
    }
});

module.exports = router;