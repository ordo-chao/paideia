import {
  getUserSessionByIdService,
  getAllUserSessionService,
  revokeUserSessionService,
  revokeAllUserSessionsService,
} from '../services/user_sessions.service.js';


export const getUserSessionByIdController = async (req, res) => {


  try {
    const id = req.params.id
    const sessions = await getUserSessionByIdService(id);

    req.log.info({ userId: req.user.id }, 'sessions fetched');
    res.status(200).json(sessions);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const getAllUserSessionController = async (req, res) => {


  try {
    const user_id = req.user.id
    const sessions = await getAllUserSessionService(user_id);

    req.log.info({ userId: req.user.id }, 'sessions updated');
    res.status(200).json(sessions);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const revokeUserSessionController = async (req, res) => {


  try {
    const id = req.params.id;
    const user_id = req.user.id
    await revokeUserSessionService(user_id, id);

    req.log.info({ userId: req.user.id }, 'sessions fetched');
    res.status(200).json({ message: 'session deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const revokeAllUserSessionsController = async (req, res) => {


  try {
    const user_id = req.user.id
    await revokeAllUserSessionsService(user_id);

    req.log.info({ userId: req.user.id }, 'sessions deleted');
    res.status(200).json({ message: 'sessions deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};
