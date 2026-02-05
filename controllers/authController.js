import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

export const signup = async (req, res) => {
  const { username, fullName, email, password } = req.body;

  try {
    console.log('=== SIGNUP REQUEST ===');
    console.log('Received data:', { username, fullName, email, password: password ? '***' : 'missing' });

    const userExists = await User.findOne({ email });

    if (userExists) {
      console.log('Signup failed: User already exists with email:', email);
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    console.log('Creating new user...');
    const user = await User.create({
      username,
      fullName,
      email,
      password,
    });

    console.log('User created successfully:', { id: user._id, username: user.username, email: user.email });

    if (user) {
      res.status(201).json({
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      console.error('User creation failed: Invalid user data');
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('=== SIGNUP ERROR ===');
    console.error('Error details:', error);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    if (error.code === 11000) {
      console.error('Duplicate key error - email already exists');
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    res.status(500).json({ message: 'Server error during signup', error: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log('=== LOGIN REQUEST ===');
    console.log('Login attempt for email:', email);

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      console.log('Login successful for user:', user.username);
      res.json({
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      console.log('Login failed: Invalid credentials for email:', email);
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('=== LOGIN ERROR ===');
    console.error('Error details:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};