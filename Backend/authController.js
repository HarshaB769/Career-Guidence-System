// backend/authController.js

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory user store (replace with a database in a real application)
const users = [];
const SECRET_KEY = 'your_super_secret_key_that_is_long_and_secure';

const signup = async (req, res) => {
  const { name, email, password, role } = req.body;

  // Basic validation
  if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required.' });
  }

  // Check if user already exists
  if (users.find((user) => user.email === email)) {
    return res.status(400).json({ message: 'User with this email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const newUser = { id: users.length + 1, name, email, password: hashedPassword, role };
  users.push(newUser);

  console.log('A new user signed up:', newUser); // For debugging
  res.status(201).json({ message: 'User created successfully' });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
  }
  
  // Find user by email
  const user = users.find((user) => user.email === email);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Check password
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Create and send token
  const token = jwt.sign({ email: user.email, id: user.id }, SECRET_KEY, {
    expiresIn: '1h',
  });

  res.status(200).json({ token });
};

module.exports = { signup, login };