import express from 'express';
const router = express.Router();
import { renderUsersIndex } from '../controllers/web.controller.js';

// GET / -> Renders the Handlebars dashboard
router.get('/', renderUsersIndex);

export default router;
