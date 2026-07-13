import express from 'express';
import { renderUsersIndex } from '../../controllers/web/user.controller.js';

const router = express.Router();

// GET / -> Renders the Handlebars dashboard
router.get('/', renderUsersIndex);

export default router;
