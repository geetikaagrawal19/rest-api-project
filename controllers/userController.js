const User = require('../models/User');

const profile = async (req, res) => {
  return res.status(200).json(req.user);
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    return res.status(200).json(users);
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { profile, getAllUsers };
