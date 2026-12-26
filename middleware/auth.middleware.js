import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ detail: 'You are not authenticated!' });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );


      req.user = decoded;
      next();

  } catch (error) {
    req.log.warn({ err: 'Invalid authentication token' })
    return res.status(401).json({ detail: 'Invalid authentication token' });
  }
};