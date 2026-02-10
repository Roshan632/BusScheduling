




const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../model/userModel");

exports.registerUser = async (req, res) => {
  try {
    const { userName, email, password, address, contactNo, role } = req.body;

    if (!email || !password || !contactNo || !userName || !address) {
      return res.status(400).json({
        message: "Please provide userName, email, password, address, and contactNo",
      });
    }

    // check if that email user already exist
    const userFound = await User.findOne({ email });
    if (userFound) {
      return res.status(400).json({
        message: "User with that email already registered",
      });
    }

    // create new user
    const userData = await User.create({
      userName,
      email,
      password: bcrypt.hashSync(password, 10),
      address,
      contactNo,
      role: role || "user",
    });

    // Generate JWT token
    const token = jwt.sign({ id: userData._id }, process.env.SECRET_KEY, {
      expiresIn: "30d",
    });



    res.status(201).json({
      message: "User registered successfully",
      token,
      data: {
        id: userData._id,
        userName: userData.userName,
        email: userData.email,
        role: userData.role,
      },
    });
  } catch (err) {
    console.error(err);

    // Duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: "Server error" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    
  // ================= ADMIN LOGIN =================
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign(
      { role: "admin", email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Admin login successful",
      token,
      data:{role: "admin",email}
    });
  }

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    // check if that email user exists or not
    const userFound = await User.findOne({ email });
    if (!userFound) {
      return res.status(404).json({
        message: "User with that email is not registered",
      });
    }

    // password check
    const isMatched = bcrypt.compareSync(password, userFound.password);
    if (!isMatched) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    // generate token
    const token = jwt.sign({ id: userFound._id }, process.env.SECRET_KEY, {
      expiresIn: "30d",
    });

    res.status(200).json({
      message: "User logged in successfully",
      token,
      data: {
        id: userFound._id,
        userName: userFound.userName,
        email: userFound.email,
        role: userFound.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

exports.getMe = async (req, res) => {
  try {
    res.status(200).json({
      user: req.user,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch user",
    });
  }
};
