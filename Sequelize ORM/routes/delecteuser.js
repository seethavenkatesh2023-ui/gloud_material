const express = require(`express`);
const {User} = require(`../models/schema`);

const router = express.Router();

router.delete(`/user/delete/:id`, async (req,res)=>{
    try {
        const id = parseInt(req.params.id);

        const existUser = await User.findOne({where: {id}})

        if (!existUser) {
            return res.status(404).json({message: `User no found`});
        }
        const deleteUser = await User.destroy({where :{id}});

        res.status(200).json({message : `User delete Successfully!`});
    } catch (err) {
        res.status(500).json({message: `Error deleting user`, error: err.message || err});
    }
});

module.exports = router;