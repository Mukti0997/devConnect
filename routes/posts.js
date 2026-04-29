const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
} = require('../controllers/postController');
const { protect } = require('../middlewares/auth');

// @route   GET /api/posts
// @route   POST /api/posts
router.route('/').get(getPosts).post(protect, createPost);

// @route   GET /api/posts/:id
// @route   PUT /api/posts/:id
// @route   DELETE /api/posts/:id
router.route('/:id').get(getPost).put(protect, updatePost).delete(protect, deletePost);

// @route   PUT /api/posts/:id/like
router.put('/:id/like', protect, likePost);

// @route   POST /api/posts/:id/comments
router.post('/:id/comments', protect, addComment);

module.exports = router;