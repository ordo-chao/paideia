import {
  createDormBedsService,
  getDormBedsByIdService,
  updateDormBedsService,
  getAllDormBedsService,
  deleteDormBedsService
} from '../services/dorm_beds.service.js';


export const createDormBedsController = async (req, res) => {
  
  try {
    const dormbeds = await createDormBedsService(req.body);

    req.log.info({ userId: req.user.id }, 'Created Dorm bed');
    res.status(200).json(dormbeds);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getDormBedsByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const dormbeds = await getDormBedsByIdService(id);

    req.log.info({ userId: req.user.id }, 'Dorm bed fetched');
    res.status(200).json(dormbeds);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateDormBedsController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const dormbeds = await updateDormBedsService(id, req.body);

    req.log.info({ userId: req.user.id }, 'Dorm bed updated');
    res.status(200).json(dormbeds);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllDormBedsController = async (req, res) => {
  

  try {
    const dormbeds = await getAllDormBedsService();

    req.log.info({ userId: req.user.id }, 'Dorm beds fetched');
    res.status(200).json(dormbeds);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteDormBedsController = async (req, res) => {
  

  try {
    const id = req.params.id
    const dormbeds = await deleteDormBedsService(id);

    req.log.info({ userId: req.user.id }, 'Dorm bed deleted');
    res.status(200).json({ message: 'Dorm bed deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};