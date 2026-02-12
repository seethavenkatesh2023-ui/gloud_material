const express = require(`express`);
const { User } = require(`../models/schema`);

const router = express.Router();

router.patch(`/user/update/:id`, async (req,res)=>{
    try {
        const {id} = req.params;
        const existUser = await User.findOne({where : {id}});
        if (!existUser) {
            return res.status(404).json({message:`User no found`});
        }
        const updateUser = await User.update(req.body,{where:{id}});

        res.status(200).json({data: updateUser, message: `User updated successfully!`});
    } catch (err) {
        res.status(500).json({message: `Error updating user`, error:err.message || err});
    }
});

module.exports = router;