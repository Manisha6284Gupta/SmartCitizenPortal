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
    // const token = jwt.sign(
    //   {
    //     id: user._id,
    //     name:user.name,
    //     email:user.email,
    //     role: user.role,
        
    //     //  departmentId: user.departmentId || null
    //   },
    //   process.env.JWT_SECRET,
    //   { expiresIn: "1d" }
    // );
    const token = jwt.sign({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  departmentId: user.departmentId  || null // ✅ ADD THIS
}, process.env.JWT_SECRET, { expiresIn: "1d" });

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
        departmentId: user.departmentId || null
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getCitizenProfile = async (req, res) => {
  try{
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    if (!user){
      return res.status(404).json({message:"User not found"});
    }
    res.status(200).json({user})
  }catch(error){
    console.error(error);
    res.status(500).json({message:"Server error"});
  }
};



export const updateProfile = async (req, res) => {
  try {
    const citizenId = req.user.id;
    const {name, phone, address} = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      citizenId,
      {name, phone, address},
      {new: true}


    ).select("-password");
    res.status(200).json({
      message : "Profile Updated successfully",
      user:updatedUser,
    });
    
  } catch (error) {
    console.log(error);
    res.status(500).json({message : "Server Error"});
    
  }
}


export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};


