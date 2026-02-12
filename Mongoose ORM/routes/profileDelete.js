const express = require(`express`);
const Profile = require(`../models/profileModel`);

const router = express.Router()

router.delete(`/profile/delete/:profileName`, async (req,res)=>{
    try {
        const {profileName} = req.params;

        if (!profileName) {
            throw {status:422,message:` profileName is required`}
        }

        const profile = await Profile.findOne({profileName})

        if (profile.leanth === 0) {
            throw {status:404,message: `Profile not found`}
        }

        const deleteprofiles = await Profile.deleteOne({profileName})

        console.log({data: deleteprofiles , message: `Profile delete successfully!`});
        

        res.json({data: deleteprofiles , message: `Profile delete successfully!`})

    } catch (err) {
        res.status(400).json({message:`Error delete profiles `, error:err})
    }
});

module.exports = router;