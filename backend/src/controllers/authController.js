import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Citizen Signup
export const signup = async (req, res) => {
  try {

    const { name, email, password, phone, address } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      role: "citizen"
    });

    await user.save();

    res.status(201).json({
      message: "Citizen registered successfully"
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
};

// export const login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     // Find user (citizen, department, control)
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "User not found" });

//     // For departments/control, maybe passwords are plain text
//     let isPasswordValid = false;

//     if (user.role === "citizen") {
//       // citizens passwords are hashed
//       isPasswordValid = await bcrypt.compare(password, user.password);
//     } else {
//       // department/control passwords are plain text
//       isPasswordValid = password === user.password;
//     }

//     if (!isPasswordValid) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign({
//       id:user._id,
//       role:user.role,
//       department:user.department || null
//     },
//     process.env.JWT_SECRET,
//     {expiresIn:"1d"}
//   )

//     // Successful login
//     res.json({
//       message: "Login successful",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };



























export const login = async (req, res) => {
  const { email, password } = req.body;

  try {

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Plain text password comparison
    const isPasswordValid = password === user.password;

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Create JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        department: user.department || null
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Send token as cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    });

    res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department || null
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};