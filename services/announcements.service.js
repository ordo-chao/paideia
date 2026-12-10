import {
  createAnnouncementRepository,
  getAnnouncementByIdRepository,
  updateAnnouncementRepository,
  getAllAnnouncementRepository,
  deleteAnnouncementRepository,
  searchAnnouncementRepository,
} from '../repositories/announcements.repository.js';

import { getClassSubjectsByIdRepository } from '../repositories/class_subjects.repository.js'
import { getClassStreamsByIdRepository } from '../repositories/class_streams.repository.js'

import {
  getUserByIdRepository,
} from '../repositories/users.repository.js';


export const createAnnouncementService = async (data) => {

  const { author_id, class_subject_id, class_stream_id, title, body, priority
  } = data

  //  check if class_subject exists
  const class_subject_exist = await getClassSubjectsByIdRepository(class_subject_id);
  if (!class_subject_exist) {
    const err = new Error('Class subject not found');
    err.statusCode = 404;
    throw err;
  }

  // check if class stream exists
  const class_stream_exist = await getClassStreamsByIdRepository(class_stream_id);
  if (!class_stream_exist) {
    const err = new Error('Class stream not found');
    err.statusCode = 404;
    throw err;
  }

  // check if title and body are strings
  if (typeof title !== 'string' || typeof body !== 'string') {
    const err = new Error('Invalid title or body');
    err.statusCode = 400;
    throw err;
  }

  // check if priority are 'low', 'normal', 'high', 'urgent'
  if (!['low', 'normal', 'high', 'urgent'].includes(priority)) {
    const err = new Error('Invalid priority');
    err.statusCode = 400;
    throw err;
  }

  // verify author_id
  const check_user = await getUserByIdRepository(author_id);
  if (!check_user) {
    const err = new Error('User not found');
    err.statusCode = 400;
    throw err;
  }

  // Create announcement if user does exist
  const announcement = await createAnnouncementRepository({ author_id, class_subject_id, class_stream_id, title, body, priority });

  return announcement;
}

export const updateAnnouncementService = async (id, data) => {

  const { author_id, class_subject_id, class_stream_id, title, body, priority
  } = data

  //  check if class_subject exists
  if (class_subject_id !== undefined) {
    const class_subject_exist = await getClassSubjectsByIdRepository(class_subject_id);
    if (!class_subject_exist) {
      const err = new Error('Class subject not found');
      err.statusCode = 404;
      throw err;
    }
  }

  // check if class stream exists
  if(class_stream_id !== undefined){
    const class_stream_exist = await getClassStreamsByIdRepository(class_stream_id);
  if (!class_stream_exist) {
    const err = new Error('Class stream not found');
    err.statusCode = 404;
    throw err;
  }
  }

  // check if title and body are strings
  if (typeof title !== 'string' && title !== undefined || typeof body !== 'string' && body !== undefined) {
    const err = new Error('Invalid title or body');
    err.statusCode = 400;
    throw err;
  }

  // check if priority are 'low', 'normal', 'high', 'urgent'
  if (priority !== undefined &&!['low', 'normal', 'high', 'urgent'].includes(priority)) {
    const err = new Error('Invalid priority');
    err.statusCode = 400;
    throw err;
  }

  // verify author_id
  if(author_id !== undefined){
    const check_user = await getUserByIdRepository(author_id);
  if (!check_user) {
    const err = new Error('User not found');
    err.statusCode = 400;
    throw err;
  }
  }

    // verify if a user exists
  const existingAnnoucement = await getAnnouncementByIdRepository(id);
  if (!existingAnnoucement) {
    const err = new Error('Annoucement does not exist');
    err.statusCode = 404;
    throw err;
  }

  // Create announcement if user does exist
  const announcement = await updateAnnouncementRepository(id,{ author_id, class_subject_id, class_stream_id, title, body, priority });

  return announcement
}

export const deleteAnnouncementService = async (id) => {


  // verify if a user exists
  const existingAnnoucement = await getAnnouncementByIdRepository(id);
  if (!existingAnnoucement) {
    const err = new Error('Admin already deleted');
    err.statusCode = 400;
    throw err;
  }

  // Delete user
  const announcement = await deleteAnnouncementRepository(id);

  // TODO: Send email to user
  return announcement;
}

export const searchAnnouncementService = async (query) => {

  // verify query is string 
  if (typeof query !== 'string') {
    const err = new Error('Query must be a string');
    err.statusCode = 400;
    throw err;
  }
  const announcement = await searchAnnouncementRepository(query);
  return announcement;
}

export const getAnnouncementByIdService = async (id) => {
  const announcement = await getAnnouncementByIdRepository(id);
  return announcement;
}

export const getAllAnnouncementService = async () => {

  // TODO: Add pagination
  const announcement = await getAllAnnouncementRepository();
  return announcement;
}