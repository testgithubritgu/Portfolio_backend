
const jwt = require("jsonwebtoken")


exports.adminController = async (req, res) => {
    const { pass } = req.body

    if (pass === process.env.ADMIN_SECRET) {
        const token = jwt.sign({ id: pass }, process.env.TOKEN_SECTET, { expiresIn: "1hr" })

        res.status(200).json({ message: "succes", success: true, token })
    } else {
        res.status(404).json({ message: "succes", success: false })
    }

}

exports.verifyToken = async (req, res) => {
    const tokenData = req.headers["authorization"]
    const token = tokenData.split(" ")[1]
    try {
        const isValidtoken = jwt.verify(token, process.env.TOKEN_SECTET)        
        res.status(200).json({message:"token match.."})
    } catch (error) {
        res.status(404).json({message:"token does not match..."})
    }
}