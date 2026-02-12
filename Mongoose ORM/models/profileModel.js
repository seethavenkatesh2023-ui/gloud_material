const mongoose = require(`mongoose`);

const profileSchema = new mongoose.Schema({
    profileName: {
        type:String,
        required: true,
    },
    age: {
        type:Number,
        required:true,
    },
    dob: {
        type: Date,
        required: true,
    },
    isActive: {
        type: Boolean,
        required: true,
        default: true,
    }
});

const Profile = mongoose.model(`Profile`,profileSchema);

module.exports = Profile;