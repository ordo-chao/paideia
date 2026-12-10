import {Dormitorys as Dormitory  , Users as User} from "../models/index.model.js";
import { Op } from "sequelize";

export const createDormitoryRepository = async (data) => {
  try {
    const dormitory = await Dormitory.create(data);
    return dormitory;
  } catch (error) {
    throw error;
  }
}

export const getDormitoryByIdRepository = async (id) => {
  try {
    const dormitory = await Dormitory.findByPk(id , {
      include: [
        {
          model: User,
          as: 'warden',
          attributes: { 
            exclude: ['password'],
            include: ['email']
           },
        },
      ],
      attributes: { exclude: ['user_id'] }
    });
    return dormitory;
  } catch (error) {
    throw error;
  }
}

export const updateDormitoryRepository = async (id, data) => {
  try {
    const dormitory = await Dormitory.findByPk(id);
    if (!dormitory) {
      throw new Error('dormitory not found');
    }

    await dormitory.update(data);
    
    return dormitory;
  } catch (error) {
    throw error;
  }
}

export const getAllDormitoryRepository = async () => {
  try {
    const  dormitory = await Dormitory.findAll({
      include: [
        {
          model: User,
          as: 'warden',
          attributes: { 
            exclude: ['password'],
            include: ['email']
           },
        },
      ],
      attributes: { exclude: ['user_id' , 'permissions'] }
    });
    return  dormitory;
  } catch (error) {
    throw error;
  }
}

export const deleteDormitoryRepository = async (id) => {
  try {
    const dormitory = await Dormitory.findByPk(id);
    if (!dormitory) {
      throw new Error('dormitory not found');
    }

    await dormitory.destroy();
    
    return dormitory;
  } catch (error) {
    throw error;
  }
}