import { randomUUID } from "crypto";
import jwt from "jsonwebtoken";
import adminAuth from '../config/firebase.config.js';

import {
  getUserByIdRepository,
  findUserByEmailRepository,
} from '../repositories/users.repository.js';

import { hash, compareHash } from '../utils/bcrypt.util.js';

import {
  generateAccessToken,
  generateRefreshToken
} from '../utils/jwt.util.js';

import {
  createUserSessionService,
} from '../services/user_sessions.service.js';

import {
  updateUserSessionRepository,
  getUserSessionByIdRepository
} from '../repositories/user_sessions.repository.js';

import sequelize from "../utils/db.util.js";

import {UserSessions as UserSession} from '../models/index.model.js';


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

  // Retrieve complete user
  const user = await getUserByIdRepository(existingUser.id);

  if (!user) {
    const error = new Error('User account not found.');
    error.statusCode = 404;
    throw error;
  }

  // Generate session UUID
  const session_id = randomUUID();

  // Generate access token
  const access_token = generateAccessToken(user);

  // Generate refresh token containing session ID
  const refresh_token = generateRefreshToken(user, session_id);

  // Hash refresh token using bcrypt
  const token_hash = await hash(refresh_token);

  // Create database session
  await createUserSessionService(
    user.id,
    session_id,
    token_hash
  );

  return {
    ...user.dataValues,
    access_token,
    refresh_token
  };
};

export const microsoftLoginService = async (idToken) => {

  if (!idToken) {
    const error = new Error('Firebase ID token is required.');
    error.statusCode = 401;
    throw error;
  }

  const decodedToken = await adminAuth.verifyIdToken(idToken, true);

  const { email, email_verified } = decodedToken;

  if (!email || !email_verified) {
    const error = new Error(
      'A verified Microsoft email address is required.'
    );

    error.statusCode = 403;
    throw error;
  }

  const existingUser = await findUserByEmailRepository(email);

  if (!existingUser) {
    const error = new Error(
      'No account found with this Microsoft email. Please register first.'
    );

    error.statusCode = 404;
    throw error;
  }

  // Retrieve complete user
  const user = await getUserByIdRepository(existingUser.id);

  if (!user) {
    const error = new Error('User account not found.');
    error.statusCode = 404;
    throw error;
  }

  // Generate session UUID
  const session_id = randomUUID();

  // Generate access token
  const access_token = generateAccessToken(user);

  // Generate refresh token containing session ID
  const refresh_token = generateRefreshToken(user, session_id);

  // Hash refresh token using bcrypt
  const token_hash = await hash(refresh_token);

  // Create database session
  await createUserSessionService(
    user.id,
    session_id,
    token_hash
  );

  return {
    ...user.dataValues,
    access_token,
    refresh_token
  };
};


export const refreshUserSessionService = async (refreshToken) => {

  if (!refreshToken) {
    const error = new Error("Refresh token is required.");
    error.statusCode = 401;
    throw error;
  }


  // 1. Verify refresh token
  let decoded;

  try {
    decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );
  } catch {
    const error = new Error("Invalid or expired refresh token.");
    error.statusCode = 401;
    throw error;
  }

  // 2. Validate token type and payload
  if (decoded.type !== "refresh") {
    const error = new Error("Invalid token type.");
    error.statusCode = 401;
    throw error;
  }

  const { id, session_id } = decoded;
  const user_id = id

  if (!user_id || !session_id) {
    const error = new Error("Invalid refresh token payload.");
    error.statusCode = 401;
    throw error;
  }

  // 3. Retrieve session
  const session = await getUserSessionByIdRepository(session_id);

  if (!session) {
    const error = new Error("Session not found.");
    error.statusCode = 401;
    throw error;
  }

  // 4. Verify session ownership
  if (String(session.user_id) !== String(user_id)) {
    const error = new Error("Invalid session ownership.");
    error.statusCode = 401;
    throw error;
  }

  // 5. Check revocation and expiry
  if (session.revoked_at) {
    const error = new Error("Session has been revoked.");
    error.statusCode = 401;
    throw error;
  }

  if (new Date(session.expires_at) <= new Date()) {
    const error = new Error("Session has expired.");
    error.statusCode = 401;
    throw error;
  }

  // 6. compareHash refresh token with stored hash
  const isValidToken = await compareHash(
    refreshToken,
    session.token_hash
  );

  if (!isValidToken) {
    const error = new Error("Refresh token is invalid.");
    error.statusCode = 401;
    throw error;
  }

  // 7. Retrieve user
  const user = await getUserByIdRepository(user_id);

  if (!user) {
    const error = new Error("User account not found.");
    error.statusCode = 404;
    throw error;
  }

  // 8. Generate replacement tokens
  const access_token = generateAccessToken(user);

  const refresh_token = generateRefreshToken(
    user,
    session_id
  );

  // 9. Hash replacement refresh token
  const token_hash = await hash(refresh_token);

  // 10. Extend session expiry by 30 days
  const expires_at = new Date(
    Date.now() + 30 * 24 * 60 * 60 * 1000
  );

  // 11. Update database session
  await sequelize.transaction(async (transaction) => {

    // Lock and re-read the latest database row
    const lockedSession = await UserSession.findOne({
      where: {
        id: session_id,
        user_id
      },
      transaction,
      lock: transaction.LOCK.UPDATE
    });

    if (
      !lockedSession ||
      lockedSession.revoked_at ||
      new Date(lockedSession.expires_at) <= new Date()
    ) {
      const error = new Error("Session is no longer active.");
      error.statusCode = 401;
      throw error;
    }

    // Check that the supplied token is still current
    const stillValid = await compareHash(
      refreshToken,
      lockedSession.token_hash
    );

    if (!stillValid) {
      const error = new Error("Refresh token has already been used.");
      error.statusCode = 401;
      throw error;
    }

    await updateUserSessionRepository(
      session_id,
      {
        token_hash,
        expires_at,
        last_used_at: new Date()
      },
      transaction
    );

  });

  return {
    access_token,
    refresh_token
  };
};