import adminAuth from '../config/firebase.config.js';
import { generateToken } from '../utils/jwt.util.js';
import {
  getUserByIdRepository,
  findUserByEmailRepository,
} from '../repositories/users.repository.js';

export const googleLoginService = async (idToken) => {
  if (!idToken) {
    const error = new Error('Firebase ID token is required.');
    error.statusCode = 401;
    throw error;
  }

  // Verify Firebase ID token
  const decodedToken = await adminAuth.verifyIdToken(idToken, true);

  const {
    uid,
    email,
    email_verified,
  } = decodedToken;

  if (!email || !email_verified) {
    const error = new Error(
      'A verified Google email address is required.'
    );

    error.statusCode = 403;
    throw error;
  }

  // Find existing user by email
  const existingUser = await findUserByEmailRepository(email);

  if (!existingUser) {
    const error = new Error(
      'No account found with this Google email. Please register first.'
    );

    error.statusCode = 404;
    throw error;
  }

  // Retrieve complete user record
  const user = await getUserByIdRepository(existingUser.id);

  if (!user) {
    const error = new Error('User account not found.');
    error.statusCode = 404;
    throw error;
  }

  // Generate application JWT
  const accessToken = generateToken(user.id);

  return {
    success: true,
    message: 'Google authentication successful.',
    accessToken,
    user,
  };
};