const express = require("express")
const { addSkill, getskills } = require("../controller/teckSkills")
const router = express.Router()

router.post("/addskill",addSkill)
router.get("/getskill",getskills)


module.exports = router