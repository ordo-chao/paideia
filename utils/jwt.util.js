import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email ,role: user.role }, // payload
    process.env.ACCESS_TOKEN_SECRET,            // secret key
    { expiresIn: "30m" }                // optional
  );
};

export const generateRefreshToken = (user , session_id) =>{
    return jwt.sign(
    { id: user.id, session_id:session_id }, // payload
    process.env.REFRESH_TOKEN_SECRET,            // secret key
    { expiresIn: "30d" }                // optional
  );
}