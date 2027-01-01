var _ = require("lodash");

const dummy = (blogs) => {
  return 1;
};

const totalLikes = (blogs) => {
  return blogs.reduce((likes, blog) => {
    return likes + blog.likes;
  }, 0);
};

const favoriteBlog = (blogs) => {
  let maxLikesBlog = null;

  blogs.forEach((blog) => {
    if (!maxLikesBlog || blog.likes > maxLikesBlog.likes) {
      maxLikesBlog = blog;
    }
  });

  return maxLikesBlog;
};

// return author name with the largest # of blogs AND their number of blogs
const mostBlogs = (blogs) => {
  // count # of appearances of each author name
  const authorBlogs = _.countBy(blogs, "author");

  // find the author with the most blogs from authorBlogs
  const prolificAuthor = _.transform(
    authorBlogs,
    (result, blogs, author) => {
      if (!result.author || blogs > result.blogs) {
        _.set(result, "author", author);
        _.set(result, "blogs", blogs);
      }
    },
    { author: null, blogs: 0 },
  );

  if (!prolificAuthor.author) {
    return null;
  }

  return prolificAuthor;
};

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
};
