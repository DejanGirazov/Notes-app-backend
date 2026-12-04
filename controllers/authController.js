import User from "../MongoDB/models/userModel.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateWebToken.js";

export const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = generateToken(user._id);
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const signUp = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!password || !email) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({ error: "Invalid email format" });
    }
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({ error: "Password must be at least 8 characters long" });
    }
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      email: normalizedEmail,
      password: hashedPassword,
    });
    const token = generateToken(user._id);
    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (err) {
    console.log("Signup error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};
export const getMe = async (req, res) => {
  try {
    return res.status(200).json({
      user: req.user,
    });
  } catch (err) {
    console.error("GetMe error:", err);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
export const update = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userId = req.user._id;

    if (!email && !password) {
      return res.status(400).json({
        error: "At least one field is required",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    if (email) {
      const normalizedEmail = email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({
          error: "Invalid email format",
        });
      }

      user.email = normalizedEmail;
    }

    if (password) {
      if (password.length < 8) {
        return res.status(400).json({
          error: "Password must be at least 8 characters long",
        });
      }

      user.password = await bcrypt.hash(password, 12);
    }

    const updatedUser = await user.save();

    return res.status(200).json({
      message: "User updated successfully",
      user: {
        id: updatedUser._id,
        email: updatedUser.email,
      },
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        error: "Email already exists",
      });
    }

    console.error("Update error:", err);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
};
