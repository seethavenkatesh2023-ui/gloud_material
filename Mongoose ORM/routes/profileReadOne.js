const express = require(`express`);
const Profile = require(`../models/profileModel`);

const router = express.Router();

router.get(`/profile/readone/:profileName`, async (req,res)=>{
    try {
        const {profileName} = req.params;

        if (!profileName) {
            return res.status(422).json({message:`ProfileName is required`})
        }

        const profile = await Profile.findOne({profileName})

        if (!profile) {
            return res.status(404).json({message: ` Profile not found`})
        }

        res.json({data : profile,message: `Profiles read one successfully!`});

    } catch (err) {
        res.status(400).json({message: `Error read profiles` , error: err})
    }

});

module.exports = router; 