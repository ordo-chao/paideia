import {
  createUserSessionRepository,
  getUserSessionByIdRepository,
  getAllUserSessionRepository,
    revokeUserSessionRepository,
  revokeAllUserSessionsRepository,
} from '../repositories/user_sessions.repository.js';

import {
  getUserByIdRepository,
} from '../repositories/users.repository.js';



export const createUserSessionService = async (user_id, session_id, token_hash) => {

  // Verify user ID.
  if (!user_id) {
    const err = new Error('User ID is required');
    err.statusCode = 400;
    throw err;
  }

  // Verify user exists.
  const user = await getUserByIdRepository(user_id);

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  // Validate token hash.
  if (!token_hash || typeof token_hash !== 'string') {
    const err = new Error('Token hash is required');
    err.statusCode = 400;
    throw err;
  }

  // Calculate expiration (30 days).
  const expires_at = new Date();
  expires_at.setDate(expires_at.getDate() + 30);

  // Create session.
  const session = await createUserSessionRepository({
    id:session_id,
    user_id,
    token_hash,
    expires_at,
    revoked_at: null,
  });

  const {token_hash: _ , ...sessionWithoutTokenHash} = session.toJSON()

  return sessionWithoutTokenHash;
};

export const getUserSessionByIdService = async (id) => {

  if (!id) {
    const err = new Error('Session ID is required');
    err.statusCode = 400;
    throw err;
  }

  const session = await getUserSessionByIdRepository(id);

  if (!session) {
    const err = new Error('User session not found');
    err.statusCode = 404;
    throw err;
  }

  const {token_hash: _ , ...sessionWithoutTokenHash} = session.toJSON()

  return sessionWithoutTokenHash;
};


export const getAllUserSessionService = async (user_id) => {
  if (!user_id) {
    const err = new Error('User ID and session ID are required');
    err.statusCode = 400;
    throw err;
  }

  // Verify user exists.
  const user = await getUserByIdRepository(user_id);

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  const sessions = await getAllUserSessionRepository(user_id);

  const {token_hash: _ , ...sessionWithoutTokenHash} = sessions.toJSON()

  return sessionWithoutTokenHash;
};

/**
 * Revoke user session by ID.
 */
export const revokeUserSessionService = async (user_id, id) => {

  if (!user_id || !id) {
    const err = new Error('User ID and session ID are required');
    err.statusCode = 400;
    throw err;
  }

  // Verify user exists.
  const user = await getUserByIdRepository(user_id);

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  // Verify session exists.
  const session = await getUserSessionByIdRepository(id);

  if (!session) {
    const err = new Error('User session not found');
    err.statusCode = 404;
    throw err;
  }

  // Verify session ownership.
  if (session.user_id !== user_id) {
    const err = new Error('You are not authorized to revoke this session');
    err.statusCode = 403;
    throw err;
  }

  // Revoke session.
  const revokedSession = await revokeUserSessionRepository(id);

    const {token_hash: _ , ...sessionWithoutTokenHash} = revokedSession.toJSON()

  return sessionWithoutTokenHash;
};

export const revokeAllUserSessionsService = async (user_id) => {

  if (!user_id) {
    const err = new Error('User ID is required');
    err.statusCode = 400;
    throw err;
  }

  // Verify user exists.
  const user = await getUserByIdRepository(user_id);

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  // Revoke all active sessions.
  const revokedCount = await revokeAllUserSessionsRepository(user_id);

    const {token_hash: _ , ...sessionWithoutTokenHash} = revokedCount.toJSON()

  return sessionWithoutTokenHash;
};