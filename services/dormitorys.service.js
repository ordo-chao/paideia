import {
  createDormitoryRepository,
  getDormitoryByIdRepository,
  updateDormitoryRepository,
  getAllDormitoryRepository,
  deleteDormitoryRepository,
} from '../repositories/dormitorys.repository.js';

import {
  getUserByIdRepository,
} from '../repositories/users.repository.js';



export const createDormitoryService = async (data) => {

    const {name,code,gender,capacity,warden_id,location,description,is_active
     } = data


    // verify status 
    if (gender !== 'male' && gender !== 'female' && gender !== 'mixed') {
      const err =  new Error('Invalid gender');
      err.statusCode = 400;
      throw err;
    }

    // verify warden_id
    const check_user = await getUserByIdRepository(warden_id);
    if (!check_user) {
      const err = new Error('User not found');
      err.statusCode = 400;
      throw err;
    }

    if (typeof name !== 'string' || typeof code !== 'string' || typeof location !== 'string'|| typeof description !== 'string') {
      const err = new Error('Invalid name , code , location or description');
      err.statusCode = 400;
      throw err;
    }

    if (typeof capacity !== 'number') {
      const err = new Error('Invalid number');
      err.statusCode = 400;
      throw err;
    }

        if (typeof is_active !== 'boolean') {
      const err = new Error('Invalid active');
      err.statusCode = 400;
      throw err;
    }

    // Create dormitory if user does exist
    const dormitory = await createDormitoryRepository({name,code,gender,capacity,warden_id,location,description,is_active});

    return dormitory;
}

export const updateDormitoryService = async (id, data) => {

    const {name,code,gender,capacity,warden_id,location,description,is_active
     } = data


    // verify status 
    if (gender !== undefined && gender !== 'male' && gender !== 'female' && gender !== 'mixed') {
      const err =  new Error('Invalid gender');
      err.statusCode = 400;
      throw err;
    }

    // verify warden_id
    if(warden_id !== undefined){
      const check_user = await getUserByIdRepository(warden_id);
    if (!check_user) {
      const err = new Error('User not found');
      err.statusCode = 400;
      throw err;
    }
    }

    if (name !== undefined && typeof name !== 'string' ||code !== undefined && typeof code !== 'string' || location !== undefined && typeof location !== 'string'||description !== undefined && typeof description !== 'string') {
      const err = new Error('Invalid name , code , location or description');
      err.statusCode = 400;
      throw err;
    }

    if (capacity !== undefined &&typeof capacity !== 'number') {
      const err = new Error('Invalid number');
      err.statusCode = 400;
      throw err;
    }

        if (is_active !== undefined && typeof is_active !== 'boolean') {
      const err = new Error('Invalid active');
      err.statusCode = 400;
      throw err;
    }

    // Create dormitory if user does exist
    const dormitory = await updateDormitoryRepository(id,{name,code,gender,capacity,warden_id,location,description,is_active});

    return dormitory;
}

export const deleteDormitoryService = async (id) => {


      // verify if a user exists
    const existingDormitory = await getDormitoryByIdRepository(id);
    if (!existingDormitory) {
      const err =  new Error('Dormitory already deleted');
      err.statusCode = 400;
      throw err;
    }

    // Delete user
    const dormitory = await deleteDormitoryRepository(id);

    // TODO: Send email to user
    return dormitory;
}

export const getDormitoryByIdService = async (id) => {
  const dormitory = await getDormitoryByIdRepository(id);
  return dormitory;
}

export const getAllDormitoryService = async () => {

  // TODO: Add pagination
  const dormitory = await getAllDormitoryRepository();
  return dormitory;
}