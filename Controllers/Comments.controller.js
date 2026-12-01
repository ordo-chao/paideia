import {
  createCommentService,
  getCommentByIdService,
  updateCommentService,
  getAllCommentService,
  deleteCommentService,
} from '../Services/Comments.service.js';


export const createCommentController = async (req, res) => {
  
  try {
    const user_id = req.user.id
    const comment = await createCommentService(user_id, req.body);

    req.log.info({ userId: req.user.id }, 'Created comment');
    res.status(200).json(comment);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getCommentByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const comment = await getCommentByIdService(id);

    req.log.info({ userId: req.user.id }, 'comment fetched');
    res.status(200).json(comment);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateCommentController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const user_id = req.user.id
    const comment = await updateCommentService(id,user_id,  req.body);

    req.log.info({ userId: req.user.id }, 'comment updated');
    res.status(200).json(comment);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllCommentController = async (req, res) => {
  

  try {
    const comment = await getAllCommentService();

    req.log.info({ userId: req.user.id }, 'comment fetched');
    res.status(200).json(comment);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteCommentController = async (req, res) => {
  

  try {
    const id = req.params.id
    const comment = await deleteCommentService(id);

    req.log.info({ userId: req.user.id }, 'Comment deleted');
    res.status(200).json({ message: 'Comment deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};
