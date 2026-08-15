import express from 'express';
const router = express.Router();

import { shortenUrl } from '../controllers/shortenerController.js';
import { getUrl } from '../controllers/redirectController.js';

// Redirection vers l'URL d'origine
router.get('/:shortUrl', getUrl);
// Raccourcir une URL
router.post('/shorten', shortenUrl);

export default router;
