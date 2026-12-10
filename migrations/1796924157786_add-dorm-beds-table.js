/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {

  // 2. Create dorm_beds table
  pgm.createTable('dorm_beds', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },

    room_id: {
      type: 'uuid',
      notNull: true,
    },

    bed_label: {
      type: 'varchar(255)',
      notNull: false,
    },


    is_occupied: {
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
    'dorm_beds',
    ['room_id', 'id'],
    {
      name: 'dorm_beds_room_id_id_idx',
    }
  );
};

export const down = (pgm) => {
  // 1. Drop indexes
  pgm.dropIndex(
    'dorm_beds',
    ['room_id', 'id'],
    {
      name: 'dorm_beds_room_id_id_idx',
    }
  );

  // 2. Drop table
  pgm.dropTable('dorm_beds');
};