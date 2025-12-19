const express = require("express")
const requireAuth = require("../middleware/requireAuth")
const {
  createBlogController,
  listBlogsController,
  getBlogByIdController
} = require("../controllers/blog.controller")

const router = express.Router()

router.post("/", requireAuth, createBlogController)
router.get("/", listBlogsController)
router.get("/:id", getBlogByIdController)

module.exports = router
