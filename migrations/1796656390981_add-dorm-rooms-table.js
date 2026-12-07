/* eslint-disable camelcase */

export const shorthands = undefined;

export const up = (pgm) => {

  // 2. Create dorm_rooms table
  pgm.createTable('dorm_rooms', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },

    dorm_id: {
      type: 'uuid',
      notNull: true,
    },

    room_number: {
      type: 'varchar(255)',
      notNull: false,
    },

    floor: {
      type: 'integer',
      notNull: false,
    },


        capacity: {
      type: 'integer',
      notNull: false,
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
    'dorm_rooms',
    ['dorm_id', 'id', 'room_number'],
    {
      name: 'dorm_rooms_dorm_id_id_room_number_idx',
    }
  );
};

export const down = (pgm) => {
  // 1. Drop indexes
  pgm.dropIndex(
    'dorm_rooms',
    ['dorm_id', 'id', 'room_number'],
    {
      name: 'dorm_rooms_dorm_id_id_room_number_idx',
    }
  );

  // 2. Drop table
  pgm.dropTable('dorm_rooms');
};