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

  console.log('[Google Auth] Verifying Firebase token');

  const decodedToken = await adminAuth.verifyIdToken(idToken, true);

  console.log('[Google Auth] Firebase token verified');

  const {
    uid,
    email,
    email_verified,
  } = decodedToken;

  if (!email || !email_verified) {
    const error = new Error('A verified Google email address is required.');
    error.statusCode = 403;
    throw error;
  }

  console.log('[Google Auth] Looking up user:', email);

  const existingUser = await findUserByEmailRepository(email);

  if (!existingUser) {
    const error = new Error(
      'No account found with this Google email. Please register first.'
    );
    error.statusCode = 404;
    throw error;
  }

  console.log('[Google Auth] Existing user found:', existingUser.id);

  const user = await getUserByIdRepository(existingUser.id);

  if (!user) {
    const error = new Error('User account not found.');
    error.statusCode = 404;
    throw error;
  }

  console.log('[Google Auth] Generating application JWT');

  const accessToken = generateToken(user.id);

  console.log('[Google Auth] Authentication successful');

  return {
    success: true,
    message: 'Google authentication successful.',
    accessToken,
    user,
  };
};
