const express = require(`express`)
const Profile = require(`../models/profileModel`);

const router = express.Router();

router.post(`/profile/create`, async (req,res)=>{
    try {
        const {profileName, age,dob,isActive} = req.body;

        if (!profileName,!age,!dob){
            throw {status:422, message :` Required fields are missing`}
        }

        const newProfile = await new Profile(req.body).save();

        console.log({data: newProfile, message : `Profile created Successfully!`});

        res.send({data: newProfile, message : `Profile created Successfully!`})
        
    } catch (err) {
        res.status(err.status || 400).json({message :`Error creating profile`, error:err});
    }
});

module.exports = router;