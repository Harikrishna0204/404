const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 🔐 REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ✅ Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // ✅ Trim values
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    // ✅ Check if user exists
    let user = await User.findOne({ email: trimmedEmail });
    if (user) {
      return res.status(400).json({ message: "User already registered" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(trimmedPassword, 10);

    // ✅ Save user
    user = new User({
      name: name.trim(),
      email: trimmedEmail,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};



// 🔐 LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    // ✅ Find user
    const user = await User.findOne({ email: trimmedEmail });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ Compare password
    const isMatch = await bcrypt.compare(trimmedPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ Create token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secret123",
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePhoto: user.profilePhoto || "",
      },
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 👤 UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, profilePhoto } = req.body;
    const { id } = req.params;

    if (!name || !email) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Check if another user has this email
    const existingUser = await User.findOne({ email: trimmedEmail });
    if (existingUser && existingUser._id.toString() !== id) {
      return res.status(400).json({ message: "Email is already in use" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name.trim();
    user.email = trimmedEmail;
    if (profilePhoto !== undefined) {
      user.profilePhoto = profilePhoto;
    }
    await user.save();

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profilePhoto: user.profilePhoto || "",
      },
      message: "Profile updated successfully"
    });

  } catch (err) {
    console.error("UPDATE PROFILE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};