const express = require("express");
const router = express.Router();
const BlogsController = require("../controllers/blogs.js");

router.get("/", BlogsController.getAllBlogs);
router.post("/", BlogsController.createBlog);

module.exports = router;
