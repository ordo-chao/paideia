import adminAuth from '../config/firebase.config.js';
import { generateToken } from '../utils/jwt.util.js';

import {
  getUserByIdRepository,
  findUserByEmailRepository,
} from '../repositories/users.repository.js';

export const googleLoginService = async (idToken) => {
  console.log('[Google Auth] Starting authentication');

  if (!idToken) {
    const error = new Error('Firebase ID token is required.');
    error.statusCode = 401;
    throw error;
  }

  const decodedToken = await adminAuth.verifyIdToken(idToken, true);

  const { email, email_verified } = decodedToken;

  if (!email || !email_verified) {
    const error = new Error('A verified Google email address is required.');
    error.statusCode = 403;
    throw error;
  }

  const existingUser = await findUserByEmailRepository(email);

  if (!existingUser) {
    const error = new Error(
      'No account found with this Google email. Please register first.'
    );
    error.statusCode = 404;
    throw error;
  }

  // 4. Retrieve complete user
  const user = await getUserByIdRepository(existingUser.id);

  if (!user) {
    const error = new Error('User account not found.');
    error.statusCode = 404;
    throw error;
  }

  const token = await generateToken(user);

  return {...user.dataValues  , token};
};
