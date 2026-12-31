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

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
};
