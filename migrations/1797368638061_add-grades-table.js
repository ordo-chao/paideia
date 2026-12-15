/* eslint-disable camelcase */
export const shorthands = undefined;

export const up = (pgm) => {


  // 2. Create grades table
  pgm.createTable('grades', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },

    student_id: {
      type: 'uuid',
      notNull: true,
    },

    class_subject_id: {
      type: 'uuid',
      notNull: true,
    },

    term_id: {
      type: 'uuid',
      notNull: true,
    },

    assignment_id: {
      type: 'uuid',
      notNull: false,
    },

    submission_id: {
      type: 'uuid',
      notNull: false,
    },

        graded_by: {
      type: 'uuid',
      notNull: true,
    },

    score: {
      type: 'float',
      notNull: true,
    },

    max_score: {
      type: 'float',
      notNull: true,
    },

    percentage: {
      type: 'float',
      notNull: true,
    },

    letter_grade: {
      type: 'varchar(5)',
      notNull: true,
    },

    is_passing: {
      type: 'boolean'
    },

    graded_at: {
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
    'grades',
    ['student_id', 'id', 'class_subject_id'],
    {
      name: 'grades_student_id_id_class_subject_id_idx',
    }
  );
};

export const down = (pgm) => {
  // 1. Drop indexes
  pgm.dropIndex(
    'grades',
    ['student_id', 'id', 'class_subject_id'],
    {
      name: 'grades_student_id_id_class_subject_id_idx',
    }
  );

  // 2. Drop table
  pgm.dropTable('grades');

};