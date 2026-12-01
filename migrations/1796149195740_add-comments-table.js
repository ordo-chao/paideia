/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {
  // 1. Create ENUM types

  // 2. Create the comments table
  pgm.createTable('comments', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    assignment_id: { type: 'uuid', allowNull: false },
    submission_id:          { type: 'uuid', allowNull: false },
    author_user_id:{ type: 'uuid', allowNull: false },
    body:        { type: 'text' },
    created_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz' },
    deleted_at: { type: 'timestamptz' },
  });

  pgm.createIndex('comments', 'assignment_id', {
    name: 'comments_assignment_id_idx',
  });
};

export const down = (pgm) => {
  // Order matters: index → table → types
  pgm.dropIndex('comments', 'assignment_id', {
    name: 'comments_assignment_id_idx',
  });

  pgm.dropTable('comments');   // drops all constraints automatically
};