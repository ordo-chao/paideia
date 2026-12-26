import { randomUUID } from "crypto";

import adminAuth from '../config/firebase.config.js';

import {
  getUserByIdRepository,
  findUserByEmailRepository,
} from '../repositories/users.repository.js';

import { hash } from '../utils/bcrypt.util.js';
import { generateToken, generateRefreshToken } from '../utils/jwt.util.js'
import { createUserSessionService } from '../services/user_sessions.service.js'

export const googleLoginService = async (idToken) => {
  if (!idToken) {
    const error = new Error('Firebase ID token is required.');
    error.statusCode = 401;
    throw error;
  }

  const decodedToken = await adminAuth.verifyIdToken(idToken, true);

  const { email, email_verified } = decodedToken;

  if (!email || !email_verified) {
    const error = new Error(
      'A verified Google email address is required.'
    );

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
  
    const access_token = generateToken(user);
    const session_id = randomUUID();
    const refresh_token = generateRefreshToken(user , session_id)
  
    // Hash password
    const token_hash = await hash(refresh_token);
    await createUserSessionService(user.id,session_id, token_hash)

  return {...user.dataValues  , access_token, refresh_token};
};