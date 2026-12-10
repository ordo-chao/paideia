import {Comments as Comment} from "../models/index.model.js";

export const createCommentRepository = async (data) => {
  try {
    const comments = await Comment.create(data);
    return comments;
  } catch (error) {
    throw error;
  }
}

export const getCommentByIdRepository = async (id) => {
  try {
    const comments = await Comment.findByPk(id);
    return comments;
  } catch (error) {
    throw error;
  }
}

export const updateCommentRepository = async (id, data) => {
  try {
    const comments = await Comment.findByPk(id);
    if (!comments) {
      throw new Error('comments not found');
    }

    await comments.update(data);
    
    return comments;
  } catch (error) {
    throw error;
  }
}

export const getAllCommentRepository = async () => {
  try {
    const  comments = await Comment.findAll();
    return  comments;
  } catch (error) {
    throw error;
  }
}

export const deleteCommentRepository = async (id) => {
  try {
    const comments = await Comment.findByPk(id);
    if (!comments) {
      throw new Error('comments not found');
    }

    await comments.destroy();
    
    return comments;
  } catch (error) {
    throw error;
  }
}