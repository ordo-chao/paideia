import {Dormitorys as Dormitory  , DormRooms as DormRoom} from "../models/index.model.js";
import { Op } from "sequelize";

export const createDormRoomRepository = async (data) => {
  try {
    const dormroom = await DormRoom.create(data);
    return dormroom;
  } catch (error) {
    throw error;
  }
}

export const getDormRoomByIdRepository = async (id) => {
  try {
    const dormroom = await DormRoom.findByPk(id , {
      include: [
        {
          model: Dormitory,
          as: 'dorm',
          attributes: { 
            // exclude: ['password'],
            // include: ['email']
           },
        },
      ],
      attributes: { exclude: ['dorm_id' , 'is_active'] }
    });
    return dormroom;
  } catch (error) {
    throw error;
  }
}

export const updateDormRoomRepository = async (id, data) => {
  try {
    const dormroom = await DormRoom.findByPk(id);
    if (!dormroom) {
      throw new Error('dormroom not found');
    }

    await dormroom.update(data);
    
    return dormroom;
  } catch (error) {
    throw error;
  }
}

export const getAllDormRoomRepository = async () => {
  try {
    const  dormroom = await DormRoom.findAll({
      include: [
        {
          model: Dormitory,
          as: 'dorm',
          attributes: { 
            // exclude: ['password'],
            // include: ['email']
           },
        },
      ],
      attributes: { exclude: ['dorm_id' , 'is_active'] }
    });
    return  dormroom;
  } catch (error) {
    throw error;
  }
}

export const deleteDormRoomRepository = async (id) => {
  try {
    const dormroom = await DormRoom.findByPk(id);
    if (!dormroom) {
      throw new Error('dormroom not found');
    }

    await dormroom.destroy();
    
    return dormroom;
  } catch (error) {
    throw error;
  }
}