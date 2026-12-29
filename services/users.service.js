import { randomUUID } from "crypto";

import {
  createUserRepository,
  getUserByIdRepository,
  updateUserRepository,
  deleteUserRepository,
  getUserPasswordRepository,
  checkDeletedUserRepository,
  searchuserRepository,
  getUsersRepository
} from '../repositories/users.repository.js';

import { createStudentService, deleteStudentService } from '../services/students.service.js'
import { createTeacherService, deleteTeacherService } from '../services/teachers.service.js'
import { createParentService, deleteParentService } from './parents.service.js';
import { createAdminService, deleteAdminService } from '../services/admins.service.js'

import { compareHash, hash } from '../utils/bcrypt.util.js';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt.util.js'
import { createUserSessionService } from '../services/user_sessions.service.js'


export const createUserService = async (data) => {

  const { email, first_name, last_name, phone, password, role, gender, date_of_birth, address, photo_url, } = data

  // Construct student object
  const { nationality, enrollment_date, current_grade,
    allergies, medical_notes
  } = data

  //  construct admin / teacher object
  const { employee_id, start_date, end_date, qualification, specialization, employment_type } = data

  //  construct parent object
  const { relationship, alternate_phone, occupation, alternate_email } = data

  // construct admin object
  const { position, office_number } = data

  // verify email 
  if (!email || !email.includes('@')) {
    const err = new Error('Invalid email');
    err.statusCode = 400;
    throw err;
  }

  // verify gender 
  if (gender !== 'male' && gender !== 'female') {
    const err = new Error('Invalid gender');
    err.statusCode = 400;
    throw err;
  }

  // verify role 
  if (role !== 'admin' && role !== 'teacher' && role !== 'student' && role !== 'parent' && role !== 'staff') {
    const err = new Error('Invalid role');
    err.statusCode = 400;
    throw err;
  }

  // verify if a user exists
  const existing = await checkDeletedUserRepository(email);
  if (existing) {
    if (existing.deleted_at === null) {
      const err = new Error('User already exists');
      err.statusCode = 400;
      throw err;
    }

    // Strategy A: reject (simplest)
    const err = new Error('This email belongs to a deactivated account. Contact support.');
    err.statusCode = 409;
    throw err;

    //  TODO Strategy B: reactivate account
  }

  // Hash password
  const hashedPassword = await hash(password);

  // Create user if user does not exist
  const user = await createUserRepository({ email, first_name, last_name, phone, password: hashedPassword, role, gender });

  // create according to role

  // studemt
  if (role === 'student') {
    await createStudentService({
      user_id: user.id, status: 'active', date_of_birth, nationality, address, photo_url, enrollment_date, current_grade,
      allergies, medical_notes
    })
  } else if (role === 'teacher') {
    await createTeacherService({
      user_id: user.id, status: 'active', employee_id, date_of_birth, address, photo_url,
      start_date, end_date, qualification, specialization, employment_type
    })
  } else if (role === 'parent') {
    await createParentService({ user_id: user.id, relationship, alternate_phone, occupation, alternate_email, address })
  } else if (role === 'admin') {
    await createAdminService({
      user_id: user.id, position, office_number, date_of_birth, address, photo_url,
      start_date, end_date, qualification, specialization, employment_type, status: 'active'
    })
  }

  // TODO: Send email to user

  const { password: _, ...userWithoutPassword } = user.toJSON();
  return userWithoutPassword;
}

export const updateUserService = async (id, data) => {

  const { email, first_name, last_name, phone } = data

  // verify if a user exists
  const existingUser = await getUserByIdRepository(id);
  if (!existingUser) {
    const err = new Error('User not found');
    err.statusCode = 400;
    throw err;
  }

  // Update user Details
  const user = await updateUserRepository(id, { email, first_name, last_name, phone });

  // TODO: Send email to user
  return user;
}

export const deleteUserService = async (id) => {


  // verify if a user exists
  const existingUser = await getUserByIdRepository(id);
  if (!existingUser) {
    const err = new Error('User already deleted');
    err.statusCode = 400;
    throw err;
  }

  // Delete user
  const user = await deleteUserRepository(id);

  if (user.role === 'student') {
    await deleteStudentService(user.id)
  } else if (user.role === 'teacher') {
    await deleteTeacherService(user.id)
  } else if (user.role === 'parent') {
    await deleteParentService(user.id)
  } else if (user.role === 'admin') {
    await deleteAdminService(user.id)
  }

  // TODO: Send email to user
  return user;
}

export const loginUserService = async (email, password) => {

  const user = await getUserPasswordRepository(email);
  // 1. Check if user exists
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Check if password is not set and user is inactive
  if (user.password === null && user.active === false) {
    const error = new Error("Password not set up");
    error.statusCode = 400;
    throw error;
  }

  // 3. Verify password
  const isMatch = await compareHash(password, user.password);

  if (!isMatch) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  // 4. Mark user as active (and optionally update last_seen)
  if (!user.active) {
    user.active = true;
  }
  user.last_seen = new Date();
  await user.save({ hooks: false }); // skip hooks to avoid recursion/side-effects

  const { password: _, ...userWithoutPassword } = user.toJSON();

  const access_token = generateAccessToken(userWithoutPassword);

  const session_id = randomUUID();
  const refresh_token = generateRefreshToken(userWithoutPassword , session_id)

  // Hash password
  const token_hash = await hash(refresh_token);
  await createUserSessionService(userWithoutPassword.id,session_id ,  token_hash)

  return { ...userWithoutPassword, access_token, refresh_token };
}

export const searchUserService = async (query) => {

  // verify query is string 
  if (typeof query !== 'string') {
    const err = new Error('Query must be a string');
    err.statusCode = 400;
    throw err;
  }
  const users = await searchuserRepository(query);
  return users;
}

export const getUserService = async (id) => {
  const user = await getUserByIdRepository(id);
  return user;
}

export const getUsersService = async () => {

  // TODO: Add pagination
  const users = await getUsersRepository();
  return users;
}