import {UserSessions as UserSession} from "../models/index.model.js";

export const createUserSessionRepository = async (data) => {
  try {
    const usersession = await UserSession.create(data);
    return usersession;
  } catch (error) {
    throw error;
  }
}

export const getUserSessionByIdRepository = async (id) => {
  try {
    const usersession = await UserSession.findByPk(id);
    return usersession;
  } catch (error) {
    throw error;
  }
}

export const getAllUserSessionRepository = async (user_id) => {
  try {
    const  usersession = await UserSession.findAll(
      {
        where: { user_id }
      }
    );
    return  usersession;
  } catch (error) {
    throw error;
  }
}

export const revokeUserSessionRepository = async (id) => {
  try {
    const userSession = await UserSession.findByPk(id);

    if (!userSession) {
      return null;
    }

    if (userSession.revoked_at) {
      return userSession;
    }

    userSession.revoked_at = new Date();

    await userSession.save();

    return userSession;

  } catch (error) {
    throw error;
  }
};


export const revokeAllUserSessionsRepository = async (user_id) => {
  try {
    const [updatedCount] = await UserSession.update(
      {
        revoked_at: new Date(),
      },
      {
        where: {
          user_id,
          revoked_at: null,
        },
      }
    );

    return updatedCount;

  } catch (error) {
    throw error;
  }
};

export const updateUserSessionRepository = async (id, data, transaction) => {
  return await UserSession.update(
    data,
    {
      where: { id },
      transaction
    }
  );
};