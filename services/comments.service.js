import {
  createCommentRepository,
  getCommentByIdRepository,
  updateCommentRepository,
  getAllCommentRepository,
  deleteCommentRepository,
} from '../repositories/comments.repository.js';

import {
  getUserByIdRepository,
} from '../repositories/users.repository.js';

import {
  getAssignmentByIdRepository
} from '../repositories/assignments.repository.js'

import {
  getSubmissionByIdRepository
} from '../repositories/submissions.repository.js'


export const createCommentService = async (author_user_id,data) => {

  const { assignment_id, submission_id, body } = data


  // verify user_id
  const check_user = await getUserByIdRepository(author_user_id);
  if (!check_user) {
    const err = new Error('User not found');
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

  if (typeof body !== 'string') {
    const err = new Error('Invalid type of body');
    err.statusCode = 400;
    throw err;
  }

  // Create comment
  const comment = await createCommentRepository({ author_user_id, assignment_id, submission_id, body });

  return comment;
}

export const updateCommentService = async (id,author_user_id, data) => {

  const { assignment_id, submission_id, body } = data


  // verify user_id
  const check_user = await getUserByIdRepository(author_user_id);
  if (!check_user) {
    const err = new Error('User not found');
    err.statusCode = 400;
    throw err;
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

    const existingComment = await getCommentByIdRepository(id);
    if(existingComment.dataValues.author_user_id !== author_user_id){
    const err = new Error('Cannot edit a comment you didn\'t write');
    err.statusCode = 400;
    throw err;
    }

  if(body !== undefined){
      if (typeof body !== 'string') {
    const err = new Error('Invalid type of body');
    err.statusCode = 400;
    throw err;
  }
  }

  // Create comment
  const comment = await updateCommentRepository(id,{ author_user_id, assignment_id, submission_id, body });

  return comment;
}

export const deleteCommentService = async (id) => {


  // verify if a user exists
  const existingComment = await getCommentByIdRepository(id);
  if (!existingComment) {
    const err = new Error('Comment already deleted');
    err.statusCode = 400;
    throw err;
  }

  // Delete user
  const comment = await deleteCommentRepository(id);

  // TODO: Send email to user
  return comment;
}

export const getCommentByIdService = async (id) => {
  const comment = await getCommentByIdRepository(id);
  return comment;
}

export const getAllCommentService = async () => {

  // TODO: Add pagination
  const comments = await getAllCommentRepository();
  return comments;
}
