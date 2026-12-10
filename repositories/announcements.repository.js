import {Announcements as Announcement  , Users as User , ClassSubjects as ClassSubject , ClassStreams as ClassStream , Subjects as Subject} from "../models/index.model.js";
import { Op, where } from "sequelize";

export const createAnnouncementRepository = async (data) => {
  try {
    const announcement = await Announcement.create(data);
    return announcement;
  } catch (error) {
    throw error;
  }
}

export const getAnnouncementByIdRepository = async (id) => {
  try {
    const announcement = await Announcement.findByPk(id,{
      include: [
        {
          model: User,
          as: 'author',
          attributes: { 
            exclude: ['password' , 'created_at' , 'updated_at' , 'deleted_at' , 'last_seen' , 'is_active'],
            include: ['email']
           },
        },
      ],
      attributes: { exclude: ['author_id'] },
    });
    return announcement;
  } catch (error) {
    throw error;
  }
}

export const updateAnnouncementRepository = async (id, data) => {
  try {
    const announcement = await Announcement.findByPk(id);
    if (!announcement) {
      throw new Error('announcement not found');
    }

    await announcement.update(data);
    
    return announcement;
  } catch (error) {
    throw error;
  }
}

export const getAllAnnouncementRepository = async () => {
  try {
    const  announcement = await Announcement.findAll({
      include: [
        {
          model: User,
          as: 'author',
          attributes: { 
            exclude: ['password' , 'created_at' , 'updated_at' , 'deleted_at' , 'last_seen' , 'is_active'],
            include: ['email']
           },
        },
      ],
      attributes: { exclude: ['author_id'] },
    });
    return  announcement;
  } catch (error) {
    throw error;
  }
}

export const deleteAnnouncementRepository = async (id) => {
  try {
    const announcement = await Announcement.findByPk(id);
    if (!announcement) {
      throw new Error('announcement not found');
    }

    await announcement.destroy();
    
    return announcement;
  } catch (error) {
    throw error;
  }
}



export const searchAnnouncementRepository = async (query) => {
  if (!query) {
    const error = new Error("Search query is required");
    error.statusCode = 400;
    throw error;
  }

  const announcement = await Announcement.findAll({
    where:{
      [Op.or]: [
        { title: { [Op.iLike]: `%${query}%` } },
        { body: { [Op.iLike]: `%${query}%` } },
      ],
    },
      include: [
        {
          model: User,
          as: 'author',
          attributes: { 
            exclude: ['password' , 'created_at' , 'updated_at' , 'deleted_at' , 'last_seen' , 'is_active'],
            include: ['email']
           },
        },
      ],
      attributes: { exclude: ['author_id'] },
});

  return announcement;
};