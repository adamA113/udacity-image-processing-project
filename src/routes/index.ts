import express from 'express';
import images from './apis/images';

const router = express.Router();

router.use('/images-processing', images);

export default router;
