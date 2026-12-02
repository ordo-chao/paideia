/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {
  // 1. Create ENUM type
  pgm.createType('dormitorys_gender_enum', [
    'male',
    'female',
    'mixed'
  ]);

  // 2. Create dormitorys table
  pgm.createTable('dormitorys', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },

    name: {
      type: 'varchar(255)',
      notNull: false,
    },

    code: {
      type: 'varchar(255)',
      notNull: false,
    },

    gender: {
      type: 'dormitorys_gender_enum',
      notNull: true,
    },

    capacity: {
      type: 'integer',
      notNull: false,
    },

    warden_id: {
      type: 'uuid',
      notNull: true,
    },

    location: {
      type: 'varchar(255)',
      notNull: false,
    },

    description: {
      type: 'text',
      notNull: true,
    },

    is_active: {
      type: 'boolean',
      notNull: true,
    },

    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },

    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('now()'),
    },

    deleted_at: {
      type: 'timestamptz',
      notNull: false,
    },
  });

  // 3. Create indexes
  pgm.createIndex(
    'dormitorys',
    ['warden_id', 'id', 'name'],
    {
      name: 'dormitorys_warden_id_id_name_idx',
    }
  );
};

export const down = (pgm) => {
  // 1. Drop indexes
  pgm.dropIndex(
    'dormitorys',
    ['warden_id', 'id', 'name'],
    {
      name: 'dormitorys_warden_id_id_name_idx',
    }
  );

  // 2. Drop table
  pgm.dropTable('dormitorys');

  // 3. Drop ENUM type
  pgm.dropType('dormitorys_gender_enum');
};