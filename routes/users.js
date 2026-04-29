const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middlewares/auth');

// All routes require authentication
router.use(protect);

// @route   GET /api/users/:id
router.get('/:id', getUserProfile);

// @route   PUT /api/users/:id
router.put('/:id', updateUserProfile);

module.exports = router;