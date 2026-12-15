import {Feedbacks as Feedback } from "../models/index.model.js";
import { Op } from "sequelize";

export const createFeedbackRepository = async (data) => {
  try {
    const feedback = await Feedback.create(data);
    return feedback;
  } catch (error) {
    throw error;
  }
}

export const getFeedbackByIdRepository = async (id) => {
  try {
    const feedback = await Feedback.findByPk(id);
    return feedback;
  } catch (error) {
    throw error;
  }
}

export const updateFeedbackRepository = async (id, data) => {
  try {
    const feedback = await Feedback.findByPk(id);
    if (!feedback) {
      throw new Error('feedback not found');
    }

    await feedback.update(data);
    
    return feedback;
  } catch (error) {
    throw error;
  }
}

export const getAllFeedbackRepository = async () => {
  try {
    const  feedback = await Feedback.findAll();
    return  feedback;
  } catch (error) {
    throw error;
  }
}

export const deleteFeedbackRepository = async (id) => {
  try {
    const feedback = await Feedback.findByPk(id);
    if (!feedback) {
      throw new Error('feedback not found');
    }

    await feedback.destroy();
    
    return feedback;
  } catch (error) {
    throw error;
  }
}