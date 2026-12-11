/* eslint-disable camelcase */
 export const shorthands = undefined;

 export const up = (pgm) => {

     pgm.createType('dorm_assignments_status_enum', [
     'assigned' , 'vacated'
   ]);

    // 2. Create dorm_assignments table
   pgm.createTable('dorm_assignments', {
     id: {
       type: 'uuid',
       primaryKey: true,
       default: pgm.func('gen_random_uuid()'),
     },

     student_id: {
       type: 'uuid',
       notNull: true,
     },

         bed_id: {
       type: 'uuid',
       notNull: true,
     },

             term_id: {
       type: 'uuid',
       notNull: true,
     },

         assigned_on: {
       type: 'timestamptz',
       notNull: true,
       default: pgm.func('now()'),
     },

             vacated_on: {
       type: 'timestamptz',
       notNull: false,
     },

           status: {
       type: 'dorm_assignments_status_enum',
       defaultValue: 'assigned',
     },

     notes: {
       type: 'text',
       notNull: false,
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
     'dorm_assignments',
     ['student_id', 'id', 'term_id'],
     {
       name: 'dorm_assignments_student_id_id_term_id_idx',
     }
   );
 };

 export const down = (pgm) => {
    // 1. Drop indexes
   pgm.dropIndex(
     'dorm_assignments',
     ['student_id', 'id', 'term_id'],
     {
       name: 'dorm_assignments_student_id_id_term_id_idx',
     }
   );

    // 2. Drop table
   pgm.dropTable('dorm_assignments');

     pgm.dropType('dorm_assignments_status_enum');
 };