import { User } from "../models/User.js";
import { generateToken } from "../../utils/tokenHelper.js";
import { validationResult } from "express-validator";
import AppError from "../../utils/AppError.js";

export const updateProfile = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError(errors.array()[0].msg, 400);
  }


  const { firstname, lastname, email } = req.body;
  const userId = req.user.userId;

  if (!firstname && !lastname && !email) {
    throw new AppError("Please provide at least one field to update", 400);
  }

  const user = await User.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (email && email !== user.email) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError("User with this email already exists", 400);
    }
    user.email = email;
  }

  if (firstname) user.firstname = firstname;
  if (lastname) user.lastname = lastname;

  await user.save();


  const payload = {
    userId: user.id,
    firstName: user.firstname,
    lastName: user.lastname,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
    deptId: user.deptId,
  };
  const token = generateToken(payload);
  res.cookie("token", token);

  return res.json({
    msg: "Profile updated successfully",
    data: {
      userId: user.id,
      firstName: user.firstname,
      lastName: user.lastname,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      deptId: user.deptId,
    },
  });
};
