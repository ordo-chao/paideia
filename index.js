import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from './utils/db.util.js';
import path from 'path';
import pinoHttp from 'pino-http';
import './models/index.model.js';
import { logger } from './utils/logger.util.js';
const log = logger.child({});
dotenv.config();

const PORT = process.env.PORT || 3001;

const app = express();

app.set('trust proxy', 1);
app.use(cors());
app.use(express.json());

// Only use pino-pretty when running in a real terminal (local dev)
const pinoHttpOptions = {
  serializers: {
    req(req) {
      return { method: req.method, url: req.url };
    },
    res(res) {
      return { statusCode: res.statusCode };
    },
    err(err) {
      return { type: err.type, message: err.message };
    },
  },
  autoLogging: false,
};

if (process.stdout.isTTY) {
  pinoHttpOptions.transport = {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
      singleLine: true,
    },
  };
}

app.use(pinoHttp(pinoHttpOptions));

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get("/", (req, res) => {
  res.status(200).json({});
});

import userRouter from './routes/users.route.js';
import studentRouter from './routes/students.route.js';
import teacherRouter from './routes/teachers.route.js';
import parentRouter from './routes/parents.route.js';
import adminRouter from './routes/admins.route.js';
import passwordRoute from './routes/passwords.route.js'
import academicyearRouter from './routes/academic_years.route.js'
import termsRouter from './routes/terms.route.js'
import classlevelsRouter from './routes/class_levels.route.js'
import classstreamsRouter from './routes/class_streams.route.js'
import subjectsRouter from './routes/subjects.route.js'
import classsubjectsRouter from './routes/class_subjects.route.js'
import enrollmentsRouter from './routes/enrollments.route.js'
import assignmentRouter from './routes/assignments.route.js'
import dynamicQuestionRouter from './routes/dynamic_questions.route.js'
import submissionRouter from './routes/submissions.route.js'
import questionResponsesRouter from './routes/question_responses.route.js'
import annoucementRouter from './routes/announcements.route.js'
import commentRouter from './routes/comments.route.js'
import dormitoryRouter from './routes/dormitorys.route.js'
import dormRoomRouter from './routes/dorm_rooms.route.js'
import dormbedRouter from './routes/dorm_beds.route.js'
import dormAssignmentRouter from './routes/dorm_assignments.route.js'
import feedbackRouter from './routes/feedbacks.route.js'
import gradeRouter from './routes/grades.route.js'
import authRouter from './routes/auth.router.js'

app.use('/user', userRouter);
app.use('/student', studentRouter);
app.use('/teacher', teacherRouter);
app.use('/parent', parentRouter);
app.use('/admin', adminRouter);
app.use('/password' , passwordRoute)
app.use('/academicyear', academicyearRouter)
app.use('/terms', termsRouter)
app.use('/classlevels', classlevelsRouter)
app.use('/classstreams', classstreamsRouter)
app.use('/subjects', subjectsRouter)
app.use('/classsubjects', classsubjectsRouter)
app.use('/enrollments', enrollmentsRouter)
app.use('/assignments', assignmentRouter)
app.use('/dynamicquestions', dynamicQuestionRouter)
app.use('/submissions', submissionRouter)
app.use('/questionresponses', questionResponsesRouter)
app.use('/announcement' , annoucementRouter)
app.use('/comment' , commentRouter)
app.use('/domitory', dormitoryRouter)
app.use('/dormroom' , dormRoomRouter)
app.use('/dormbed', dormbedRouter)
app.use('/dormassignment' , dormAssignmentRouter)
app.use('/feedback' , feedbackRouter)
app.use('/grade', gradeRouter)
app.use('/auth', authRouter)



app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();

    log.info("Models synced...");
    log.info(`Server running on port ${PORT}`);
  } catch (error) {
    console.error(error);
    log.error("Database error:", error);
  }
});