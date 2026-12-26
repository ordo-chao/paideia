/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {
  pgm.createTable('user_sessions', {
    id: {
      type: 'uuid',
      primaryKey: true,
    },

    user_id: {
      type: 'uuid',
      notNull: true,
    },

    token_hash: {
      type: 'text',
      notNull: true,
    },

    expires_at: {
      type: 'timestamptz',
      notNull: true,
    },

    revoked_at: {
      type: 'timestamptz',
      notNull: false,
    },

    last_used_at: {
      type: 'timestamptz',
      notNull: false,
    },

    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },
  });

  // Each refresh token hash must be unique.
  pgm.createIndex('user_sessions', 'token_hash', {
    unique: true,
    name: 'user_sessions_token_hash_unique_idx',
  });

  // Efficiently retrieve sessions belonging to a user.
  pgm.createIndex('user_sessions', 'user_id', {
    name: 'user_sessions_user_id_idx',
  });

  // Useful when cleaning up expired sessions.
  pgm.createIndex('user_sessions', 'expires_at', {
    name: 'user_sessions_expires_at_idx',
  });
};

export const down = (pgm) => {
  pgm.dropTable('user_sessions');
};