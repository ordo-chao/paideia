import { googleLoginService } from '../services/auth.service.js';

export const googleLoginController = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Firebase ID token is required.',
      });
    }

    const idToken = authHeader.substring(7);

    const result = await googleLoginService(idToken);

    return res.status(200).json(result);

  } catch (error) {

  req.log?.error({
    message: error.message,
    code: error.code,
    name: error.name,
    stack: error.stack,
  }, 'Google authentication failed');

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : 'Google authentication failed. Please try again.',
    });
  }
};
