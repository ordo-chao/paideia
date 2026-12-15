import {
  createGradeService,
  getGradeByIdService,
  updateGradeService,
  getAllGradeService,
  deleteGradeService,
} from '../services/grades.service.js';


export const createGradeController = async (req, res) => {
  
  try {
    const user_id = req.user.id
    const grade = await createGradeService(req.body);

    req.log.info({ userId: req.user.id }, 'Created grade');
    res.status(200).json(grade);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getGradeByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const grade = await getGradeByIdService(id);

    req.log.info({ userId: req.user.id }, 'grade fetched');
    res.status(200).json(grade);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateGradeController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const user_id = req.user.id
    const grade = await updateGradeService(id,  req.body);

    req.log.info({ userId: req.user.id }, 'grade updated');
    res.status(200).json(grade);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllGradeController = async (req, res) => {
  

  try {
    const grade = await getAllGradeService();

    req.log.info({ userId: req.user.id }, 'grade fetched');
    res.status(200).json(grade);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteGradeController = async (req, res) => {
  

  try {
    const id = req.params.id
    const grade = await deleteGradeService(id);

    req.log.info({ userId: req.user.id }, 'grade deleted');
    res.status(200).json({ message: 'grade deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};
