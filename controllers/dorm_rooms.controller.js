import {
  createDormRoomService,
  getDormRoomByIdService,
  updateDormRoomService,
  getAllDormRoomService,
  deleteDormRoomService
} from '../services/dorm_rooms.service.js';


export const createDormRoomController = async (req, res) => {
  
  try {
    const dormroom = await createDormRoomService(req.body);

    req.log.info({ userId: req.user.id }, 'Created Dorm room');
    res.status(200).json(dormroom);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getDormRoomByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const dormroom = await getDormRoomByIdService(id);

    req.log.info({ userId: req.user.id }, 'Dorm room fetched');
    res.status(200).json(dormroom);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateDormRoomController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const dormroom = await updateDormRoomService(id, req.body);

    req.log.info({ userId: req.user.id }, 'Dorm room updated');
    res.status(200).json(dormroom);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllDormRoomController = async (req, res) => {
  

  try {
    const dormroom = await getAllDormRoomService();

    req.log.info({ userId: req.user.id }, 'Dorm rooms fetched');
    res.status(200).json(dormroom);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteDormRoomController = async (req, res) => {
  

  try {
    const id = req.params.id
    const dormroom = await deleteDormRoomService(id);

    req.log.info({ userId: req.user.id }, 'Dorm room deleted');
    res.status(200).json({ message: 'Dorm room deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};