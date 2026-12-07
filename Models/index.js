import AcademicYears from './Academic_Years.model.js';
import Admins from './Admins.model.js';
import Announcements from './Announcement.model.js';
import Assignments from './Assignment.model.js';
import ClassLevels from './Class_Levels.model.js';
import ClassStreams from './Class_Streams.model.js';
import ClassSubjects from './Class_Subjects.model.js';
import Comments from './Comment.model.js';
import DormAssignments from './Dorm_Assignments.model.js';
import DormBeds from './Dorm_Beds.model.js';
import DormRooms from './Dorm_Rooms.model.js';
import Dormitorys from './Dormitorys.model.js';
import DynamicQuestions from './Dynamic_Question.model.js';
import Enrollments from './Enrollments.model.js';
import Feedback from './Feedback.model.js';
import Grade from './Grade.model.js';
import LearningMaterial from './Learning_Material.model.js';
import MaterialView from './Material_View.model.js';
import Parents from './Parents.model.js';
import QuestionResponses from './Question_Response.model.js';
import RubricCriterion from './Rubric_Criterion.model.js';
import RubricScore from './Rubric_Score.model.js';
import Rubric from './Rubric.model.js';
import Students from './Students.model.js';
import Subjects from './Subjects.model.js';
import Submissions from './Submission.model.js';
import Teachers from './Teachers.model.js';
import Terms from './Terms.model.js';
import Users from './Users.model.js';
import ParentStudent from './Parent_Student.model.js';
import Token from './Token.model.js'

/* ---------------- Users ↔ role tables ---------------- */

Users.hasMany(Students, {
  foreignKey: 'user_id',
  as: 'studentProfile',
  onDelete: 'CASCADE',
});
Students.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
  onDelete: 'CASCADE',
});

Users.hasMany(Teachers, {
  foreignKey: 'user_id',
  as: 'teacherProfile',
  onDelete: 'CASCADE',
});
Teachers.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
  onDelete: 'CASCADE',
});

Admins.hasMany(Admins, {
  foreignKey: 'user_id',
  as: 'adminProfile',
  onDelete: 'CASCADE',
});
Admins.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
  onDelete: 'CASCADE',
});

Users.hasMany(Parents, {
  foreignKey: 'user_id',
  as: 'parentProfile',
  onDelete: 'CASCADE',
});
Parents.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
  onDelete: 'CASCADE',
});

Token.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
  onDelete: 'CASCADE',
})

Users.hasMany(Token, {
  foreignKey: 'user_id',
  as: 'tokens',
  onDelete: 'CASCADE',
})

Terms.belongsTo(AcademicYears, {
  foreignKey: 'academic_year_id',
  as: 'academicYear',
  onDelete: 'CASCADE',
});

AcademicYears.hasMany(Terms, {
  foreignKey: 'academic_year_id',
  as: 'terms',
  onDelete: 'CASCADE',
});


ClassStreams.belongsTo(ClassLevels, {
  foreignKey: 'class_level_id',
  as: 'classLevel',
  onDelete: 'CASCADE',
});

ClassLevels.hasMany(ClassStreams, {
  foreignKey: 'class_level_id',
  as: 'classStreams',
  onDelete: 'CASCADE',
});

ClassStreams.belongsTo(AcademicYears, {
  foreignKey: 'academic_year_id',
  as: 'academicYears',
  onDelete: 'CASCADE',
});

AcademicYears.hasMany(ClassStreams, {
  foreignKey: 'academic_year_id',
  as: 'classStreams',
  onDelete: 'CASCADE',
});

ClassStreams.belongsTo(Teachers, {
  foreignKey: 'class_teacher_id',
  as: 'teacher',
  onDelete: 'CASCADE',
});

ClassSubjects.belongsTo(ClassStreams, {
  foreignKey: 'class_stream_id',
  as: 'classStream',
  onDelete: 'CASCADE',
});

ClassStreams.hasMany(ClassSubjects, {
  foreignKey: 'class_stream_id',
  as: 'classSubjects',
  onDelete: 'CASCADE',
});

ClassSubjects.belongsTo(Teachers, {
  foreignKey: 'teacher_id',
  as: 'teacher',
  onDelete: 'CASCADE',
});

Teachers.hasMany(ClassSubjects, {
  foreignKey: 'teacher_id',
  as: 'classSubjects',
  onDelete: 'CASCADE',
});

ClassSubjects.belongsTo(Subjects, {
  foreignKey: 'subject_id',
  as: 'subject',
  onDelete: 'CASCADE',
});

Subjects.hasMany(ClassSubjects, {
  foreignKey: 'subject_id',
  as: 'classSubjects',
  onDelete: 'CASCADE',
});

Enrollments.belongsTo(Students, {
  foreignKey: 'student_id',
  as: 'student',
  onDelete: 'CASCADE',
});

Students.hasMany(Enrollments, {
  foreignKey: 'student_id',
  as: 'enrollments',
  onDelete: 'CASCADE',
});

Enrollments.belongsTo(ClassStreams, {
  foreignKey: 'class_stream_id',
  as: 'classStream',
  onDelete: 'CASCADE',
});

ClassStreams.hasMany(Enrollments, {
  foreignKey: 'class_stream_id',
  as: 'enrollments',
  onDelete: 'CASCADE',
});



// Teachers.belongsTo(ClassStreams, {
//   foreignKey: 'class_stream_id',
//   as: 'classStream',
//   onDelete: 'CASCADE',
// });

/* ---------------- Parents ↔ Students (M:N) ---------------- */

Parents.belongsToMany(Students, {
  through: ParentStudent,
  foreignKey: 'parent_user_id',
  otherKey: 'student_user_id',
  as: 'children',
});

Students.belongsToMany(Parents, {
  through: ParentStudent,
  foreignKey: 'student_user_id',
  otherKey: 'parent_user_id',
  as: 'parents',
});

/* ---------------- Through-model associations ---------------- */
/* Aliases here are namespaced on ParentStudent only — they MUST match
   the `as:` values used by belongsToMany for `through:` includes to work. */

ParentStudent.belongsTo(Students, {
  foreignKey: 'student_user_id',
  as: 'children',
  onDelete: 'CASCADE',
});

ParentStudent.belongsTo(Parents, {
  foreignKey: 'parent_user_id',
  as: 'parents',
  onDelete: 'CASCADE',
});

/* Reverse (hasMany) — optional, only needed if you query the link table
   directly with includes. Distinct aliases to avoid clashing. */

Students.hasMany(ParentStudent, {
  foreignKey: 'student_user_id',
  as: 'studentParentLinks',
  onDelete: 'CASCADE',
});

Parents.hasMany(ParentStudent, {
  foreignKey: 'parent_user_id',
  as: 'parentStudentLinks',
  onDelete: 'CASCADE',
});

Assignments.belongsTo(ClassSubjects, {
  foreignKey: 'class_subject_id',
  as: 'classSubjects',
  onDelete: 'CASCADE',
});

ClassSubjects.hasMany(Assignments, {
  foreignKey: 'class_subject_id',
  as: 'assignments',
  onDelete: 'CASCADE',
});

Assignments.belongsTo(Teachers, {
  foreignKey: 'teacher_id',
  as: 'teacher',
  onDelete: 'CASCADE',
});

Teachers.hasMany(Assignments, {
  foreignKey: 'teacher_id',
  as: 'assignments',
  onDelete: 'CASCADE',
});

Assignments.belongsTo(Terms, {
  foreignKey: 'term_id',
  as: 'term',
  onDelete: 'CASCADE',
});

Terms.hasMany(Assignments, {
  foreignKey: 'term_id',
  as: 'assignments',
  onDelete: 'CASCADE',
});

Submissions.belongsTo(Assignments, {
  foreignKey: 'assignment_id',
  as: 'assignment',
  onDelete: 'CASCADE',
});

Assignments.hasMany(Submissions, {
  foreignKey: 'assignment_id',
  as: 'submissions',
  onDelete: 'CASCADE',
});

Submissions.belongsTo(Students, {
  foreignKey: 'student_id',
  as: 'student',
  onDelete: 'CASCADE',
});

Students.hasMany(Submissions, {
  foreignKey: 'student_id',
  as: 'submissions',
  onDelete: 'CASCADE',
});

QuestionResponses.belongsTo(Submissions, {
  foreignKey: 'submission_id',
  as: 'submission',
  onDelete: 'CASCADE',
});

Submissions.hasMany(QuestionResponses, {
  foreignKey: 'submission_id',
  as: 'questionResponses',
  onDelete: 'CASCADE',
});

QuestionResponses.belongsTo(DynamicQuestions, {
  foreignKey: 'question_id',
  as: 'question',
  onDelete: 'CASCADE',
});

DynamicQuestions.hasMany(QuestionResponses, {
  foreignKey: 'question_id',
  as: 'questionResponses',
  onDelete: 'CASCADE',
});

Announcements.belongsTo(ClassSubjects, {
  foreignKey: 'class_subject_id',
  as: 'classSubjects',
  onDelete: 'CASCADE',
});

ClassSubjects.hasMany(Announcements, {
  foreignKey: 'class_subject_id',
  as: 'announcements',
  onDelete: 'CASCADE',
});

Announcements.belongsTo(ClassStreams, {
  foreignKey: 'class_stream_id',
  as: 'classStreams',
  onDelete: 'CASCADE',
});

ClassStreams.hasMany(Announcements, {
  foreignKey: 'class_stream_id',
  as: 'announcements',
  onDelete: 'CASCADE',
});

Announcements.belongsTo(Users, {
  foreignKey: 'author_id',
  as: 'author',
  onDelete: 'CASCADE',
});

Users.hasMany(Announcements, {
  foreignKey: 'author_id',
  as: 'announcements',
  onDelete: 'CASCADE',
});

Comments.belongsTo(Assignments, {
  foreignKey: 'assignment_id',
  as: 'assignments',
  onDelete: 'CASCADE',
})

Assignments.hasMany(Comments, {
  foreignKey: 'assignment_id',
  as: 'comments',
  onDelete: 'CASCADE',
})

Submissions.hasMany(Comments, {
  foreignKey: 'submission_id',
  as: 'comments',
  onDelete: 'CASCADE',
})

Comments.belongsTo(Submissions, {
    foreignKey: 'assignment_id',
  as: 'submissions',
  onDelete: 'CASCADE',
})

Comments.belongsTo(Users, {
  foreignKey: 'author_user_id',
  as: 'author',
  onDelete: 'CASCADE',
});

Users.hasMany(Comments, {
  foreignKey: 'author_user_id',
  as: 'comments',
  onDelete: 'CASCADE',
});

Dormitorys.belongsTo(Users, {
  foreignKey: 'warden_id',
  as: 'warden',
  onDelete: 'CASCADE',
});

Users.hasMany(Dormitorys, {
  foreignKey: 'warden_id',
  as: 'dormitorys',
  onDelete: 'CASCADE',
});

DormRooms.belongsTo(Dormitorys, {
  foreignKey: 'dorm_id',
  as: 'dorm',
  onDelete: 'CASCADE',
});

Dormitorys.hasMany(DormRooms, {
  foreignKey: 'dorm_id',
  as: 'dorm_room',
  onDelete: 'CASCADE',
});

export {
  AcademicYears,
  Admins,
  Announcements,
  Assignments,
  ClassLevels,
  ClassStreams,
  ClassSubjects,
  Comments,
  DormAssignments,
  DormBeds,
  DormRooms,
  Dormitorys,
  DynamicQuestions,
  Enrollments,
  Feedback,
  Grade,
  LearningMaterial,
  MaterialView,
  Parents,
  QuestionResponses,
  RubricCriterion,
  RubricScore,
  Rubric,
  Students,
  Subjects,
  Submissions,
  Teachers,
  Terms,
  Users,
  ParentStudent,
  Token
};