const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { profile, getAllUsers } = require('../controllers/userController');

router.get('/profile', auth, profile);
router.get('/users', auth, admin, getAllUsers);

module.exports = router;
