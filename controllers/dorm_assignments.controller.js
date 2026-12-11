import {
  createDormAssignmentService,
  getDormAssignmentByIdService,
  updateDormAssignmentService,
  getAllDormAssignmentService,
  deleteDormAssignmentService
} from '../services/dorm_assignments.service.js';


export const createDormAssignmentController = async (req, res) => {
  
  try {
    const dormassignments = await createDormAssignmentService(req.body);

    req.log.info({ userId: req.user.id }, 'Created Dorm assignment');
    res.status(200).json(dormassignments);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getDormAssignmentByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const dormassignments = await getDormAssignmentByIdService(id);

    req.log.info({ userId: req.user.id }, 'Dorm assignment fetched');
    res.status(200).json(dormassignments);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateDormAssignmentController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const dormassignments = await updateDormAssignmentService(id, req.body);

    req.log.info({ userId: req.user.id }, 'Dorm assignment updated');
    res.status(200).json(dormassignments);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllDormAssignmentController = async (req, res) => {
  

  try {
    const dormassignments = await getAllDormAssignmentService();

    req.log.info({ userId: req.user.id }, 'Dorm assignments fetched');
    res.status(200).json(dormassignments);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteDormAssignmentController = async (req, res) => {
  

  try {
    const id = req.params.id
    const dormassignments = await deleteDormAssignmentService(id);

    req.log.info({ userId: req.user.id }, 'Dorm assignment deleted');
    res.status(200).json({ message: 'Dorm assignment deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};