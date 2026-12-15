import {Grades as Grade} from "../models/index.model.js";

export const createGradeRepository = async (data) => {
  try {
    const grades = await Grade.create(data);
    return grades;
  } catch (error) {
    throw error;
  }
}

export const getGradeByIdRepository = async (id) => {
  try {
    const grades = await Grade.findByPk(id);
    return grades;
  } catch (error) {
    throw error;
  }
}

export const updateGradeRepository = async (id, data) => {
  try {
    const grades = await Grade.findByPk(id);
    if (!grades) {
      throw new Error('grades not found');
    }

    await grades.update(data);
    
    return grades;
  } catch (error) {
    throw error;
  }
}

export const getAllGradeRepository = async () => {
  try {
    const  grades = await Grade.findAll();
    return  grades;
  } catch (error) {
    throw error;
  }
}

export const deleteGradeRepository = async (id) => {
  try {
    const grades = await Grade.findByPk(id);
    if (!grades) {
      throw new Error('grades not found');
    }

    await grades.destroy();
    
    return grades;
  } catch (error) {
    throw error;
  }
}