import {
  createFeedbackService,
  getFeedbackByIdService,
  updateFeedbackService,
  getAllFeedbackService,
  deleteFeedbackService,
} from '../services/feedbacks.service.js';


export const createFeedbackController = async (req, res) => {
  
  try {
    const user_id = req.user.id
    const feedback = await createFeedbackService(user_id, req.body);

    req.log.info({ userId: req.user.id }, 'Created feedback');
    res.status(200).json(feedback);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getFeedbackByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const feedback = await getFeedbackByIdService(id);

    req.log.info({ userId: req.user.id }, 'feedback fetched');
    res.status(200).json(feedback);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateFeedbackController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const user_id = req.user.id
    const feedback = await updateFeedbackService(id,user_id,  req.body);

    req.log.info({ userId: req.user.id }, 'feedback updated');
    res.status(200).json(feedback);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllFeedbackController = async (req, res) => {
  

  try {
    const feedback = await getAllFeedbackService();

    req.log.info({ userId: req.user.id }, 'feedback fetched');
    res.status(200).json(feedback);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteFeedbackController = async (req, res) => {
  

  try {
    const id = req.params.id
    const feedback = await deleteFeedbackService(id);

    req.log.info({ userId: req.user.id }, 'feedback deleted');
    res.status(200).json({ message: 'feedback deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};
