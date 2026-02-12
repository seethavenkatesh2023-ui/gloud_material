const express = require(`express`);
const Profile = require(`../models/profileModel`);

const router = express.Router();

router.patch(`/profile/update`,async (req,res)=>{
    try {
        const {profileName} = req.body.filter;

        if (!profileName) {
            throw { status:422,message:`ProfileName is required for update`}   
        }

        const profiles = await Profile.find({profileName})
        if (profiles.leanth === 0 ) {
            throw {status:404,message:`ProfileName not found`}
        }

        const updateResult = await Profile.updateOne(
            {profileName:profileName},
            {$set:req.body.fields}
        );

        res.json({data: updateResult,message: ` Profile Updated successfully!`})

        console.log({data: updateResult,message: ` Profile Updated successfully!`});
        
    } catch (err) {
        res.status(400).json({message:` Error updating profile`,error:err})
    }
});

module.exports = router;