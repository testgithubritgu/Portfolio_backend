const skillModel = require("../model/TeckSkill")

exports.addSkill = async (req, res) => {
    const { TeckName, skill } = req.body
    if (!TeckName || !skill) {
        return res.status(401).json({ message: "invalid credintials", success: false })
    }
    try {
        const convertedSkillToArray = skill.split(",")
        console.log(convertedSkillToArray)
        const newSkill = await skillModel.create({
            TeckName,
            skill: convertedSkillToArray
        })
        res.status(200).json({ message: "added skill ", success: true, skills: newSkill })
    } catch (error) {
        res.status(500).json({ message: "internal server error", success: false })
    }

}
exports.getskills = async(req ,res)=>{
    try {
        const getskill = await skillModel.find()
        console.log(getskill)
        res.status(200).json({"message":"success",data:getskill})
    } catch (error) {
        return res.status(500).json({message:"internal server error",success:false})
    }
}
