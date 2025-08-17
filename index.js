const express = require("express")
const app = express()
require("dotenv").config()
const skillRout = require("./rout/SkillSection")
const { dbconnect } = require("./db/db")
const cors = require("cors")
const { adminController, verifyToken } = require("./controller/adminController")
app.use(cors())
const port = process.env.PORT || 5001
app.use(express.json())


app.use("/skill", skillRout)
app.post("/admin_pass",adminController)
app.post("/check_token",verifyToken)
dbconnect().then(() => {

    app.listen(port, () => {
        console.log("server started on port 3001😎")
    })
}) 
