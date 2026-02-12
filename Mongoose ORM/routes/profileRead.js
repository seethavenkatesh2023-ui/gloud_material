const express = require(`express`);
const Profile = require(`../models/profileModel`);

const router = express.Router();

router.post(`/profile/read`, async (req,res)=>{
    try{
        const profiles = await Profile.find();

        res.json({data : profiles, message : ` Profiles read successfilly!`});
        
    }catch(err){
        res.status(400).json({message: `Error read profiles`, error:err})
    }
});

module.exports = router;