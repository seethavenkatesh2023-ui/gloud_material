const express = require(`express`);
const {User} = require(`../models/schema`);

const router = express.Router();

router.post(`/user/read`, async(req,res)=>{
    try{
        const users = await User.findAll();
        
        res.status(200).json({data: users,message: ` Users fetched successfully!`});
    }catch(err){
        res.status(500).json({message: `Error fetching users`, error:err.message || err});
    }
});

module.exports = router;