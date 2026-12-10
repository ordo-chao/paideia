import {
  createAnnouncementService,
  getAnnouncementByIdService,
  updateAnnouncementService,
  getAllAnnouncementService,
  deleteAnnouncementService,
  searchAnnouncementService
} from '../services/announcements.service.js';


export const createAnnouncementController = async (req, res) => {
  
  try {
    const announcement = await createAnnouncementService(req.body);

    req.log.info({ userId: req.user.id }, 'Created Annoucements');
    res.status(200).json(announcement);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};


export const getAnnouncementByIdController = async (req, res) => {
  

  try {
    const id  = req.params.id
    const announcement = await getAnnouncementByIdService(id);

    req.log.info({ userId: req.user.id }, 'Annoucements fetched');
    res.status(200).json(announcement);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}


export const updateAnnouncementController = async (req, res) => {
  

  try {
    const id = req.params.id;
    const announcement = await updateAnnouncementService(id, req.body);

    req.log.info({ userId: req.user.id }, 'Annoucements updated');
    res.status(200).json(announcement);

  } catch (error) {
   req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};



export const getAllAnnouncementController = async (req, res) => {
  

  try {
    const announcement = await getAllAnnouncementService();

    req.log.info({ userId: req.user.id }, 'Annoucementss fetched');
    res.status(200).json(announcement);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const deleteAnnouncementController = async (req, res) => {
  

  try {
    const id = req.params.id
    const announcement = await deleteAnnouncementService(id);

    req.log.info({ userId: req.user.id }, 'Annoucements deleted');
    res.status(200).json({ message: 'Annoucements deleted successfully' });

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
};

export const searchAnnouncementController = async (req, res) => {

  try {
    const query = req.query.query
    const announcement = await searchAnnouncementService(query);

    req.log.info({ userId: req.user.id }, 'Annoucementss fetched');
    res.status(200).json(announcement);

  } catch (error) {
    req.log.error({ err: error })
    res.status(error.statusCode || 500).json({ message: error.message });
  }
}