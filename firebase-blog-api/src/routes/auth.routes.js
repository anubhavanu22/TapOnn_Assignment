const express=require("express")
console.log("✅ auth.routes.js loaded")
const { signup, login, me } = require("../controllers/auth.controller")
const requireAuth = require("../middleware/requireAuth")
const router=express.Router()

router.post("/signup",signup)
router.post("/login", login)
router.get("/me", requireAuth, me)
module.exports=router
