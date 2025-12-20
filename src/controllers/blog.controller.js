const {
  createBlog,
  listBlogs,
  getBlogById
} = require("../services/blog.service")

const createBlogController = async (req, res) => {
  const { title, content } = req.body

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    })
  }

  const blogId = await createBlog({
    title,
    content,
    authorId: req.user.uid,
    authorEmail: req.user.email
  })

  return res.status(201).json({
    message: "Blog created",
    blogId
  })
}

const listBlogsController = async (req, res) => {
  const blogs = await listBlogs()
  return res.status(200).json(blogs)
}

const getBlogByIdController = async (req, res) => {
  const blog = await getBlogById(req.params.id)

  if (!blog) {
    return res.status(404).json({
      message: "Blog not found"
    })
  }

  return res.status(200).json(blog)
}

module.exports = {
  createBlogController,
  listBlogsController,
  getBlogByIdController
}
