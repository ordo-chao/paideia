import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email ,role: user.role }, // payload
    process.env.JWT_SECRET,            // secret key
    { expiresIn: "4h" }                // optional
  );
};