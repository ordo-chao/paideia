/* eslint-disable camelcase */
 export const shorthands = undefined;

 export const up = (pgm) => {


    // 2. Create feedback table
   pgm.createTable('feedback', {
     id: {
       type: 'uuid',
       primaryKey: true,
       default: pgm.func('gen_random_uuid()'),
     },

     grade_id: {
       type: 'uuid',
       notNull: false,
     },

         submission_id: {
       type: 'uuid',
       notNull: false,
     },

             user_id: {
       type: 'uuid',
       notNull: false,
     },

          comment: {
       type: 'text',
       notNull: false,
     },

               audio_note_url: {
       type: 'text',
       notNull: false,
     },

     is_private:{
      type : 'boolean'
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
     'feedback',
     ['grade_id', 'id', 'submission_id'],
     {
       name: 'feedback_grade_id_id_submission_id_idx',
     }
   );
 };

 export const down = (pgm) => {
    // 1. Drop indexes
   pgm.dropIndex(
     'feedback',
     ['grade_id', 'id', 'submission_id'],
     {
       name: 'feedback_grade_id_id_submission_id_idx',
     }
   );

    // 2. Drop table
   pgm.dropTable('feedback');

 };