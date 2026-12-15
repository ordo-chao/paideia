import {
  createFeedbackRepository,
  getFeedbackByIdRepository,
  updateFeedbackRepository,
  getAllFeedbackRepository,
  deleteFeedbackRepository,
} from '../repositories/feedbacks.repository.js';

import {getSubmissionByIdRepository } from '../repositories/submissions.repository.js'
import {getUserByIdRepository} from '../repositories/users.repository.js'


export const createFeedbackService = async (user_id ,data) => {

  const { grade_id, submission_id , comment , audio_note_url , is_private } = data


  // verify user_id
    const check_user = await getUserByIdRepository(user_id);
  if (!check_user) {
    const err = new Error('Teacher not found');
    err.statusCode = 400;
    throw err;
  }

  if(submission_id !== undefined){
    const check_submission = await getSubmissionByIdRepository(submission_id);
  if (!check_submission) {
    const err = new Error('Submission not found');
    err.statusCode = 400;
    throw err;
  }
  }

  if (comment !== undefined && typeof comment !== 'string' || audio_note_url !== undefined && typeof audio_note_url !== 'string') {
    const err = new Error('Invalid type of comment or audio note');
    err.statusCode = 400;
    throw err;
  }

  if(is_private !== undefined && typeof is_private !== 'boolean'){
    const err = new Error('Invalid type of boolean');
    err.statusCode = 400;
    throw err;
  }

  // Create comment
  const feedback = await createFeedbackRepository({ grade_id, submission_id, user_id , comment , audio_note_url , is_private});

  return feedback;
}

export const updateFeedbackService = async (id, user_id ,  data) => {

    const { grade_id, submission_id , parent_id , comment , audio_note_url , is_private } = data


  // verify user_id
  if(user_id !== undefined){
    const check_user = await getUserByIdRepository(user_id);
  if (!check_user) {
    const err = new Error('Teacher not found');
    err.statusCode = 400;
    throw err;
  }
  }

  if(parent_id !== undefined){
        const check_parent = await getUserByIdRepository(parent_id);
  if (!check_parent) {
    const err = new Error('Parent not found');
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

  if (comment !== undefined && typeof comment !== 'string' || audio_note_url !== undefined && typeof audio_note_url !== 'string') {
    const err = new Error('Invalid type of comment or audio note');
    err.statusCode = 400;
    throw err;
  }

  if(is_private !== undefined && typeof is_private !== 'boolean'){
    const err = new Error('Invalid type of boolean');
    err.statusCode = 400;
    throw err;
  }

  // Create feedback
  const feedback = await updateFeedbackRepository(id ,{ grade_id, submission_id, user_id , comment , audio_note_url , is_private});

  return feedback;
}

export const deleteFeedbackService = async (id) => {


  // verify if a user exists
  const existingfeedback = await getFeedbackByIdRepository(id);
  if (!existingfeedback) {
    const err = new Error('Feedback already deleted');
    err.statusCode = 400;
    throw err;
  }

  // Delete user
  const feedback = await deleteFeedbackRepository(id);

  // TODO: Send email to user
  return feedback;
}

export const getFeedbackByIdService = async (id) => {
  const feedback = await getFeedbackByIdRepository(id);
  return feedback;
}

export const getAllFeedbackService = async () => {

  // TODO: Add pagination
  const feedbacks = await getAllFeedbackRepository();
  return feedbacks;
}
