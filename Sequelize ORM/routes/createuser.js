const express = require(`express`);
const {User} = require(`../models/schema`);

const router = express.Router();

router.post(`/user/create`, async (req,res)=>{
    try{
        const {name,email} = req.body;
        if (!name || !email) {
            return res.status(422).json({message : `Required fields are missing`})
        }
        const newUser = await User.create({name:name,email:email});

        console.log({data : newUser,message :`User created successfuly!`});

        res.status(201).json({data: newUser,message :`User created successfuly!`})
        
    }
    catch(err){
        if (err.message == "validation error") {
            res.status(409).json({error:err.message,message: `Email address is already exist`})
        }
        res.status(500).json({message:`Error creating user`, error: err.message || err});
    }
});

module.exports = router;