import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE
    }
  );
};

export const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(401).json({
        success: false,
        message: "Email does not exist"
      });

    }

    const isMatched = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatched) {

      return res.status(401).json({
        success: false,
        message: "Invalid Password"
      });

    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message:"Admin login successfully",
      token,
      user
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};