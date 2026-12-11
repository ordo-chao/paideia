import {
  createDormAssignmentRepository,
  getDormAssignmentByIdRepository,
  updateDormAssignmentRepository,
  getAllDormAssignmentRepository,
  deleteDormAssignmentRepository,
} from '../repositories/dorm_assignments.repository.js';

import {getUserByIdRepository} from '../repositories/users.repository.js'
import {getDormBedsByIdRepository} from '../repositories/dorm_beds.repository.js'
import {getTermByIdRepository} from '../repositories/terms.repository.js'



export const createDormAssignmentService = async (data) => {

    const {student_id,bed_id,term_id,assigned_on,vacated_on,status,notes
     } = data

     const check_user = await getUserByIdRepository(student_id);
    if (!check_user) {
      const err = new Error('Student not found');
      err.statusCode = 400;
      throw err;
    }

         const check_bed = await getDormBedsByIdRepository(bed_id);
    if (!check_bed) {
      const err = new Error('Bed not found');
      err.statusCode = 400;
      throw err;
    }

             const check_term = await getTermByIdRepository(term_id);
    if (!check_term) {
      const err = new Error('Term not found');
      err.statusCode = 400;
      throw err;
    }

    if(status !== 'assigned' && status !== 'vacated'){
            const err = new Error('Incorrect status');
      err.statusCode = 400;
      throw err;
    }

    if(typeof notes !== 'string'){
                  const err = new Error('Incorrect notes');
      err.statusCode = 400;
      throw err;
    }

    const dateOnlyRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (
      (assigned_on && !dateOnlyRegex.test(assigned_on)) ||
      (vacated_on && !dateOnlyRegex.test(vacated_on))
    ) {
      const err = new Error('Invalid date format. Expected YYYY-MM-DD');
      err.statusCode = 400;
      throw err;
    }

    // Create dormroom if dorm does exist
    const dormassignments = await createDormAssignmentRepository({student_id,bed_id,term_id,assigned_on,vacated_on,status,notes});

    return dormassignments;
}

export const updateDormAssignmentService = async (id, data) => {

    const {student_id,bed_id,term_id,assigned_on,vacated_on,status,notes
     } = data

    if(student_id !== undefined){
       const check_user = await getUserByIdRepository(student_id);
    if (!check_user) {
      const err = new Error('Student not found');
      err.statusCode = 400;
      throw err;
    }
    }

     if(bed_id !== undefined){
          const check_bed = await getDormBedsByIdRepository(bed_id);
    if (!check_bed) {
      const err = new Error('Bed not found');
      err.statusCode = 400;
      throw err;
    }
     }

     if(term_id !== undefined){
              const check_term = await getTermByIdRepository(term_id);
    if (!check_term) {
      const err = new Error('Term not found');
      err.statusCode = 400;
      throw err;
    }
     }

    if(status !== undefined && status !== 'assigned' && status !== undefined && status !== 'vacated'){
            const err = new Error('Incorrect status');
      err.statusCode = 400;
      throw err;
    }

    if(notes !== undefined && typeof notes !== 'string'){
                  const err = new Error('Incorrect notes');
      err.statusCode = 400;
      throw err;
    }

    const dateOnlyRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (
      (assigned_on !== undefined && !dateOnlyRegex.test(assigned_on)) ||
      (vacated_on !== undefined  && !dateOnlyRegex.test(vacated_on))
    ) {
      const err = new Error('Invalid date format. Expected YYYY-MM-DD');
      err.statusCode = 400;
      throw err;
    }

    // Create dormroom if dorm does exist
    const dormassignments = await updateDormAssignmentRepository(id ,{student_id,bed_id,term_id,assigned_on,vacated_on,status,notes});

    return dormassignments;
}

export const deleteDormAssignmentService = async (id) => {


      // verify if a user exists
    const existingDormAssignment = await getDormAssignmentByIdRepository(id);
    if (!existingDormAssignment) {
      const err =  new Error('Dorm Assignment already deleted');
      err.statusCode = 400;
      throw err;
    }

    // Delete user
    const dormassignments = await deleteDormAssignmentRepository(id);

    // TODO: Send email to user
    return dormassignments;
}

export const getDormAssignmentByIdService = async (id) => {
  const dormassignments = await getDormAssignmentByIdRepository(id);
  return dormassignments;
}

export const getAllDormAssignmentService = async () => {

  // TODO: Add pagination
  const dormassignments = await getAllDormAssignmentRepository();
  return dormassignments;
}