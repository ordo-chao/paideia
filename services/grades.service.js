import {
  createGradeRepository,
  getGradeByIdRepository,
  updateGradeRepository,
  getAllGradeRepository,
  deleteGradeRepository,
} from '../repositories/grades.repository.js';

import {
  getUserByIdRepository,
} from '../repositories/users.repository.js';

import {
  getAssignmentByIdRepository
} from '../repositories/assignments.repository.js'

import {
  getSubmissionByIdRepository
} from '../repositories/submissions.repository.js'

import {
 getTermByIdRepository
} from '../repositories/terms.repository.js'

import {
 getClassSubjectsByIdRepository
} from '../repositories/class_subjects.repository.js'


export const createGradeService = async (data) => {

  const { student_id, class_subject_id, term_id , assignment_id , submission_id,
    score , max_score , percentage , letter_grade , is_passing , graded_by
   } = data


  // verify user_id
  const check_student = await getUserByIdRepository(student_id);
  if (!check_student) {
    const err = new Error('student not found');
    err.statusCode = 400;
    throw err;
  }

    const check_teacher = await getUserByIdRepository(graded_by);
  if (!check_teacher) {
    const err = new Error('teacher not found');
    err.statusCode = 400;
    throw err;
  }

      const check_term = await getTermByIdRepository(term_id);
  if (!check_term) {
    const err = new Error('term not found');
    err.statusCode = 400;
    throw err;
  }

        const check_class_subject = await getClassSubjectsByIdRepository(class_subject_id);
  if (!check_class_subject) {
    const err = new Error('Class subject not found');
    err.statusCode = 400;
    throw err;
  }

  const check_assignment = await getAssignmentByIdRepository(assignment_id);
  if (!check_assignment) {
    const err = new Error('Assignment not found');
    err.statusCode = 400;
    throw err;
  }

  const check_submission = await getSubmissionByIdRepository(submission_id);
  if (!check_submission) {
    const err = new Error('Submission not found');
    err.statusCode = 400;
    throw err;
  }

        if (typeof letter_grade !== 'string') {
    const err = new Error('Invalid type of letter grade');
    err.statusCode = 400;
    throw err;
  }

          if (typeof score !== 'number' || typeof max_score !== 'number' || typeof percentage !== 'number') {
    const err = new Error('Invalid type of score or  max score or percentage');
    err.statusCode = 400;
    throw err;
  }

    if(is_passing !== undefined && typeof is_passing !== 'boolean'){
    const err = new Error('Invalid type of is passing boolean');
    err.statusCode = 400;
    throw err;
  }

  // Create comment
  const grade = await createGradeRepository({ student_id, class_subject_id, term_id , assignment_id , submission_id,
    score , max_score , percentage , letter_grade , is_passing , graded_by });

  return grade;
}

export const updateGradeService = async (id, data) => {

   const { student_id, class_subject_id, term_id , assignment_id , submission_id,
    score , max_score , percentage , letter_grade , is_passing , graded_by
   } = data


  // verify user_id
  if(student_id !== undefined){
    const check_student = await getUserByIdRepository(student_id);
  if (!check_student) {
    const err = new Error('student not found');
    err.statusCode = 400;
    throw err;
  }
  }

  if(graded_by !== undefined){
      const check_teacher = await getUserByIdRepository(graded_by);
  if (!check_teacher) {
    const err = new Error('teacher not found');
    err.statusCode = 400;
    throw err;
  }
  }

   if(term_id !== undefined){
       const check_term = await getTermByIdRepository(term_id);
  if (!check_term) {
    const err = new Error('term not found');
    err.statusCode = 400;
    throw err;
  }
   }

  if(class_subject_id !== undefined){
          const check_class_subject = await getTermByIdRepository(class_subject_id);
  if (!check_class_subject) {
    const err = new Error('Class subject not found');
    err.statusCode = 400;
    throw err;
  }
  }

  if(assignment_id !== undefined){
    const check_assignment = await getAssignmentByIdRepository(assignment_id);
  if (!check_assignment) {
    const err = new Error('Assignment not found');
    err.statusCode = 400;
    throw err;
  }
  }

  if(submission_id !== undefined){
    const check_submission = await getSubmissionByIdRepository(submission_id);
  if (!check_submission) {
    const err = new Error('Submission not found');
    err.statusCode = 400;
    throw err;
  }
  }

        if (letter_grade !== undefined && typeof letter_grade !== 'string') {
    const err = new Error('Invalid type of letter grade');
    err.statusCode = 400;
    throw err;
  }

          if ( score !== undefined && typeof score !== 'number' || max_score !== undefined && typeof max_score !== 'number' || percentage !== undefined && typeof percentage !== 'number') {
    const err = new Error('Invalid type of score or  max score or percentage');
    err.statusCode = 400;
    throw err;
  }

    if(is_passing !== undefined && typeof is_passing !== 'boolean'){
    const err = new Error('Invalid type of is passing boolean');
    err.statusCode = 400;
    throw err;
  }

  // Create comment
  const grade = await updateGradeRepository(id ,{ student_id, class_subject_id, term_id , assignment_id , submission_id,
    score , max_score , percentage , letter_grade , is_passing , graded_by });

  return grade;
}

export const deleteGradeService = async (id) => {


  // verify if a user exists
  const existingGrade = await getGradeByIdRepository(id);
  if (!existingGrade) {
    const err = new Error('Grade already deleted');
    err.statusCode = 400;
    throw err;
  }

  // Delete user
  const grade = await deleteGradeRepository(id);

  // TODO: Send email to user
  return grade;
}

export const getGradeByIdService = async (id) => {
  const grade = await getGradeByIdRepository(id);
  return grade;
}

export const getAllGradeService = async () => {

  // TODO: Add pagination
  const grade = await getAllGradeRepository();
  return grade;
}
