import {DormRooms as DormRooms  , DormBeds as DormBeds} from "../models/index.model.js";
import { Op } from "sequelize";

export const createDormBedsRepository = async (data) => {
  try {
    const dormbeds = await DormBeds.create(data);
    return dormbeds;
  } catch (error) {
    throw error;
  }
}

export const getDormBedsByIdRepository = async (id) => {
  try {
    const dormbeds = await DormBeds.findByPk(id , {
      include: [
        {
          model: DormRooms,
          as: 'dorm_room',
          attributes: { 
            // exclude: ['password'],
            // include: ['email']
           },
        },
      ],
      attributes: { exclude: ['room_id' , 'is_active'] }
    });
    return dormbeds;
  } catch (error) {
    throw error;
  }
}

export const updateDormBedsRepository = async (id, data) => {
  try {
    const dormbeds = await DormBeds.findByPk(id);
    if (!dormbeds) {
      throw new Error('dormbeds not found');
    }

    await dormbeds.update(data);
    
    return dormbeds;
  } catch (error) {
    throw error;
  }
}

export const getAllDormBedsRepository = async () => {
  try {
    const  dormbeds = await DormBeds.findAll({
      include: [
        {
          model: DormRooms,
          as: 'dorm_room',
          attributes: { 
            // exclude: ['password'],
            // include: ['email']
           },
        },
      ],
      attributes: { exclude: ['room_id' , 'is_active'] }
    });
    return  dormbeds;
  } catch (error) {
    throw error;
  }
}

export const deleteDormBedsRepository = async (id) => {
  try {
    const dormbeds = await DormBeds.findByPk(id);
    if (!dormbeds) {
      throw new Error('dormbeds not found');
    }

    await dormbeds.destroy();
    
    return dormbeds;
  } catch (error) {
    throw error;
  }
}