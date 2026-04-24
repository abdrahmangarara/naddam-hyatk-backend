import express from 'express';
import cors from 'cors';
import db from './config/db.js';

db();

const app = express();

app.use(cors());
app.use(express.json());

export default app;