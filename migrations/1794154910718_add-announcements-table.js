/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {
  // 1. Create ENUM types
  pgm.createType('announcements_priority_enum', [
    'low', 'normal', 'high', 'urgent'
  ]);
    pgm.createType('announcements_type_enum', [
    'notification', 'email', 'paper'
  ]);

  // 2. Create the announcements table
  pgm.createTable('announcements', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },
    class_subject_id: { type: 'uuid', allowNull: false },
    class_stream_id:          { type: 'uuid', allowNull: false },
    author_id:          { type: 'uuid', allowNull: false },
    title: { type: 'varchar(255)', allowNull: false }, // max 255 chars', defaultValue: 1 },
    body:        { type: 'text' },
    expires_at:   { type: 'timestamptz', allowNull: true },
    is_published:        { type: 'boolean', defaultValue: false },
    priority: {
      type: 'announcements_priority_enum',
      defaultValue: 'low',
    },
    type: {
        type: 'announcements_type_enum',
        defaultValue: 'email',
      },
      attachements: { type: 'text[]' },
      
    published_at: { type: 'timestamptz', notNull: true, default: pgm.func('now()') },
    updated_at: { type: 'timestamptz' },
    deleted_at: { type: 'timestamptz' },
  });

  pgm.createIndex('announcements', 'deleted_at', {
    name: 'announcements_deleted_at_idx',
  });
};

export const down = (pgm) => {
  // Order matters: index → table → types
  pgm.dropIndex('announcements', 'deleted_at', {
    name: 'announcements_deleted_at_idx',
  });

  pgm.dropTable('announcements');   // drops all constraints automatically

  // Drop ALL enum types that were created
  pgm.dropType('announcements_priority_enum');
   pgm.dropType('announcements_type_enum');
};