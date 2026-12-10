import {
  createDormBedsRepository,
  getDormBedsByIdRepository,
  updateDormBedsRepository,
  getAllDormBedsRepository,
  deleteDormBedsRepository,
} from '../repositories/dorm_beds.repository.js';

import {
  getDormRoomByIdRepository,
} from '../repositories/dorm_rooms.repository.js';



export const createDormBedsService = async (data) => {

    const {room_id,bed_label,is_occupied
     } = data


    // verify warden_id
    const check_dorm_room = await getDormRoomByIdRepository(room_id);
    if (!check_dorm_room) {
      const err = new Error('Dorm Room not found');
      err.statusCode = 400;
      throw err;
    }

    if (typeof bed_label !== 'string') {
      const err = new Error('Invalid bed label');
      err.statusCode = 400;
      throw err;
    }


        if (typeof is_occupied !== 'boolean') {
      const err = new Error('Invalid Is Active');
      err.statusCode = 400;
      throw err;
    }

    // Create dormroom if dorm does exist
    const dormbeds = await createDormBedsRepository({room_id,bed_label,is_occupied});

    return dormbeds;
}

export const updateDormBedsService = async (id, data) => {

    const {room_id,bed_label,is_occupied
     } = data


    // verify warden_id
    if(room_id !== undefined){
      const check_dorm_room = await getDormRoomByIdRepository(room_id);
    if (!check_dorm_room) {
      const err = new Error('Dorm Room not found');
      err.statusCode = 400;
      throw err;
    }
    }

    if (bed_label !== undefined && typeof bed_label !== 'string') {
      const err = new Error('Invalid bed label');
      err.statusCode = 400;
      throw err;
    }


        if (is_occupied !== undefined && typeof is_occupied !== 'boolean') {
      const err = new Error('Invalid Is Active');
      err.statusCode = 400;
      throw err;
    }

    // Create dormroom if dorm does exist
    const dormbeds = await updateDormBedsRepository(id ,{room_id,bed_label,is_occupied});

    return dormbeds;
}

export const deleteDormBedsService = async (id) => {


      // verify if a user exists
    const existingDormBeds = await getDormBedsByIdRepository(id);
    if (!existingDormBeds) {
      const err =  new Error('Dorm Room already deleted');
      err.statusCode = 400;
      throw err;
    }

    // Delete user
    const dormbeds = await deleteDormBedsRepository(id);

    // TODO: Send email to user
    return dormbeds;
}

export const getDormBedsByIdService = async (id) => {
  const dormbeds = await getDormBedsByIdRepository(id);
  return dormbeds;
}

export const getAllDormBedsService = async () => {

  // TODO: Add pagination
  const dormbeds = await getAllDormBedsRepository();
  return dormbeds;
}