import { DormAssignments as DormAssignments , Students as Student , Users as User , DormBeds as DormBed , Terms as Term , AcademicYears as AcademicYear} from "../models/index.model.js";
import { Op } from "sequelize";

export const createDormAssignmentRepository = async (data) => {
  try {
    const dormassignments = await DormAssignments.create(data);
    return dormassignments;
  } catch (error) {
    throw error;
  }
}

export const getDormAssignmentByIdRepository = async (id) => {
  try {
    const dormassignments = await DormAssignments.findByPk(id,{
      include: [
        {
          model: Term,
          as: 'term',
          attributes: { 
            exclude: ['created_at' , 'updated_at' , 'deleted_at'],
           },
           include:[
            {
              model : AcademicYear,
            as :'academicYear',
            attributes: { 
            exclude: ['created_at' , 'updated_at' , 'deleted_at'],
           }
          }
           ]
        },
        {
          model: DormBed,
          as: 'bed',
          attributes: { 
            exclude: ['created_at' , 'updated_at' , 'deleted_at'],
           },
        },
        {
          model: Student,
          as: 'student',
          attributes: { 
            exclude: ['created_at' , 'updated_at' , 'deleted_at'],
           },
          include: [
           {
          model: User,
          as: 'user',
          attributes: { 
            exclude: ['id' , 'last_seen' ,'created_at' , 'updated_at' , 'deleted_at' , 'password'],
           },
        },
          ]
        },
      ],
      attributes: { exclude: ['class_stream_id','teacher_id','subject_id' ,'created_at' , 'updated_at' , 'deleted_at'] },
    });
    return dormassignments;
  } catch (error) {
    throw error;
  }
}

export const updateDormAssignmentRepository = async (id, data) => {
  try {
    const dormassignments = await DormAssignments.findByPk(id);
    if (!dormassignments) {
      throw new Error('dormassignments not found');
    }

    await dormassignments.update(data);
    
    return dormassignments;
  } catch (error) {
    throw error;
  }
}

export const getAllDormAssignmentRepository = async () => {
  try {
    const  dormassignments = await DormAssignments.findAll();
    return  dormassignments;
  } catch (error) {
    throw error;
  }
}

export const deleteDormAssignmentRepository = async (id) => {
  try {
    const dormassignments = await DormAssignments.findByPk(id);
    if (!dormassignments) {
      throw new Error('dormassignments not found');
    }

    await dormassignments.destroy();
    
    return dormassignments;
  } catch (error) {
    throw error;
  }
}