import { googleLoginService , refreshUserSessionService , microsoftLoginService } from '../services/auth.service.js';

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

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : 'Google authentication failed. Please try again.',
    });
  }
};

export const microsoftLoginController = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Firebase ID token is required.',
      });
    }

    const idToken = authHeader.substring(7);

    const result = await microsoftLoginService(idToken);

    return res.status(200).json(result);

  } catch (error) {

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : 'Microsoft authentication failed. Please try again.',
    });
  }
};

export const refreshUserSessionController = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        const tokens = await refreshUserSessionService(refreshToken);

            req.log.info({ userId: req.params.id }, 'Session refreshed successfully');
        return res.status(200).json({
            message: "Session refreshed successfully",
            ...tokens
        });

    } catch (error) {
      req.log.error({ err:  error.message })
        return res.status(401).json({
            message: error.message
        });
    }
};