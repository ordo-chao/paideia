import {
  createDormitoryService,
  getDormitoryByIdService,
  updateDormitoryService,
  getAllDormitoryService,
  deleteDormitoryService
} from '../services/dormitorys.service.js';


export const createDormitoryController = async (req, res) => {
  
  try {
    const dormitory = await createDormitoryService(req.body);

    req.log.info({ userId: req.user.id }, 'Created Dormitory');
    res.status(200).json(dormitory);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getDormitoryByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const dormitory = await getDormitoryByIdService(id);

    req.log.info({ userId: req.user.id }, 'Dormitory fetched');
    res.status(200).json(dormitory);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateDormitoryController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const dormitory = await updateDormitoryService(id, req.body);

    req.log.info({ userId: req.user.id }, 'Dormitory updated');
    res.status(200).json(dormitory);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllDormitoryController = async (req, res) => {
  

  try {
    const dormitory = await getAllDormitoryService();

    req.log.info({ userId: req.user.id }, 'Dormitorys fetched');
    res.status(200).json(dormitory);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteDormitoryController = async (req, res) => {
  

  try {
    const id = req.params.id
    const dormitory = await deleteDormitoryService(id);

    req.log.info({ userId: req.user.id }, 'Dormitory deleted');
    res.status(200).json({ message: 'Dormitory deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};