const mongoose = require("mongoose")

const skillsSchema   = new mongoose.Schema({
    TeckName:{
        type:String,
        required:true
    },
    skill:[
        {type:String}
    ]
})
module.exports = mongoose.model("SkillCollection",skillsSchema)