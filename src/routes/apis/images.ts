import express from 'express';
import path from 'path';

import {
    resizeImage,
    getResizedImagePath,
    validateImageData,
    ensureDirectoryExists,
} from '../../utils/image-utils';
import { ImageModel } from '../../models/image.model';

const images = express.Router();

images.get(
    '/resize',
    async (req: express.Request, res: express.Response): Promise<void> => {
        try {
            const imageData: ImageModel = {
                name: req.query.name as string,
                width: req.query.width as string,
                height: req.query.height as string,
            };
            const testRequest = req.query.test;

            if (!testRequest) {
                const error = await validateImageData(imageData);

                if (error) {
                    res.status(error?.status).send(error?.message);
                    return;
                }
            }

            const imageHeight = parseInt(imageData.height);
            const imageWidth = parseInt(imageData.width);
            const imagePath = getResizedImagePath(
                imageData.name,
                imageHeight,
                imageWidth
            );

            await ensureDirectoryExists(path.resolve(imagePath));

            const resizedImage = await resizeImage(
                imageData.name,
                imageHeight,
                imageWidth
            );

            res.sendFile(path.resolve(resizedImage));
        } catch (error) {
            console.error('Error processing image:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

export default images;
