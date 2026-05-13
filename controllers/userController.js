const userModel = require('../models/userModel');

// POST API FOR USER
const createUser = async (req, res) => {
     const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await userModel.create({ name, email, password });
    
    return res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select('-password');

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// GET BY ID
const getUserById = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// UPDATE USER
const updateUser = async (req, res) => {
  try {
    const user = await userModel.findByIdAndUpdate(
        req.params.id, req.body, { new: true }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const user = await userModel.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};


module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };