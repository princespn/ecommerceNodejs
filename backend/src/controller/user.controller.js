const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

exports.registerUser = async (req, res) => {
  try {
    const { fullname, email, mobile, password } = req.body;

    const existingUser = await User.findOne({ email });
    
    
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: fullname,
      email,
      mobile,
      password: hashedPassword,
    });

    res.status(201).json({ success: true, userId: user._id });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select(
    "name email mobile"
  );
  res.json({ success: true, user });
};

exports.isAuthenticatedUser = (req, res, next) => {
    try {
      const { token } = req.cookies;
      if (!token) return res.status(401).json({ message: "Login required" });
  
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ message: "Token expired" });
    }
  };

  