const express= require("express")
const router = require("./routes/auth.routes")
const blogRoutes = require("./routes/blog.routes")
const app=express()

app.use(express.json())
app.use("/auth",router)





app.use("/blogs", blogRoutes)
module.exports=app