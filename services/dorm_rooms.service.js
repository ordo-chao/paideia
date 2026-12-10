import {
  createDormRoomRepository,
  getDormRoomByIdRepository,
  updateDormRoomRepository,
  getAllDormRoomRepository,
  deleteDormRoomRepository,
} from '../repositories/dorm_rooms.repository.js';

import {
  getDormitoryByIdRepository,
} from '../repositories/dormitorys.repository.js';



export const createDormRoomService = async (data) => {

    const {dorm_id,room_number,floor,capacity,is_active
     } = data


    // verify warden_id
    const check_dorm = await getDormitoryByIdRepository(dorm_id);
    if (!check_dorm) {
      const err = new Error('Dorm not found');
      err.statusCode = 400;
      throw err;
    }

    if (typeof room_number !== 'string') {
      const err = new Error('Invalid room number');
      err.statusCode = 400;
      throw err;
    }

    if (typeof capacity !== 'number' || typeof floor !== 'number') {
      const err = new Error('Invalid capacity or floor');
      err.statusCode = 400;
      throw err;
    }

        if (typeof is_active !== 'boolean') {
      const err = new Error('Invalid active');
      err.statusCode = 400;
      throw err;
    }

    // Create dormroom if dorm does exist
    const dormroom = await createDormRoomRepository({dorm_id,room_number,floor,capacity,is_active});

    return dormroom;
}

export const updateDormRoomService = async (id, data) => {

       const {dorm_id,room_number,floor,capacity,is_active
     } = data


    // verify warden_id
   if(dorm_id !== undefined){
     const check_dorm = await getDormitoryByIdRepository(dorm_id);
    if (!check_dorm) {
      const err = new Error('Dorm not found');
      err.statusCode = 400;
      throw err;
    }
   }

    if (room_number !== undefined && typeof room_number !== 'string') {
      const err = new Error('Invalid room number');
      err.statusCode = 400;
      throw err;
    }

    if (capacity !== undefined && typeof capacity !== 'number' || floor !== undefined && typeof floor !== 'number') {
      const err = new Error('Invalid floor or capacity ');
      err.statusCode = 400;
      throw err;
    }

        if (is_active !== undefined && typeof is_active !== 'boolean') {
      const err = new Error('Invalid active');
      err.statusCode = 400;
      throw err;
    }

    const dormroom = await updateDormRoomRepository(id,{dorm_id,room_number,floor,capacity,is_active});

    return dormroom;
}

export const deleteDormRoomService = async (id) => {


      // verify if a user exists
    const existingDormRoom = await getDormRoomByIdRepository(id);
    if (!existingDormRoom) {
      const err =  new Error('Dorm Room already deleted');
      err.statusCode = 400;
      throw err;
    }

    // Delete user
    const dormRoom = await deleteDormRoomRepository(id);

    // TODO: Send email to user
    return dormRoom;
}

export const getDormRoomByIdService = async (id) => {
  const dormRoom = await getDormRoomByIdRepository(id);
  return dormRoom;
}

export const getAllDormRoomService = async () => {

  // TODO: Add pagination
  const dormRoom = await getAllDormRoomRepository();
  return dormRoom;
}