import path from 'path';
import { promises as fsPromises } from 'fs';

import { ImageModel } from '../models/image.model';
import sharp from 'sharp';

export const getAvailableImages = async (): Promise<(string | undefined)[]> => {
    try {
        const imagesFullPath = path.resolve(__dirname, '../images/original/');
        console.log('imagesFullPath', imagesFullPath);

        return (await fsPromises.readdir(imagesFullPath)).map(
            (filename: string) => filename.split('.')[0]
        );
    } catch (e) {
        console.error(e);
        return [];
    }
};

export const validateImageData = async (
    imageData: ImageModel
): Promise<{
    message: string;
    status: number;
} | null> => {
    const imageWidth = parseInt(imageData.width);
    const imageHeight = parseInt(imageData.height);
    const allAvailableImages = (await getAvailableImages()).join(', ');
    console.log('allAvailableImages99', allAvailableImages);

    if (!imageData.name) {
        return {
            message: 'Image name is required',
            status: 400,
        };
    } else if (allAvailableImages.indexOf(imageData.name) === -1) {
        return {
            message: `Please pass one of these images: ${allAvailableImages}`,
            status: 404,
        };
    }

    if (!imageData.width) {
        return {
            message: 'Image width is required',
            status: 400,
        };
    } else if (imageWidth <= 0 || isNaN(imageWidth)) {
        return {
            message: 'Image width must be a positive number',
            status: 400,
        };
    }

    if (!imageData.height) {
        return {
            message: 'Image height is required',
            status: 400,
        };
    } else if (imageHeight <= 0 || isNaN(imageHeight)) {
        return {
            message: 'Image height must be a positive number',
            status: 400,
        };
    }

    return null;
};

export const resizeImage = (
    name: string,
    height: number,
    width: number
): Promise<string> => {
    const outputImagePath = getResizedImagePath(name, height, width);

    return new Promise((resolve, reject) => {
        sharp(path.resolve(`src/images/original/${name}.jpg`))
            .resize({
                height: height,
                width: width,
            })
            .toFile(outputImagePath)
            .then(() => resolve(outputImagePath))
            .catch(err => reject(err));
    });
};

export const getResizedImagePath = (
    name: string,
    height: number,
    width: number
): string => {
    return `src/images/resized/${name}${height}-${width}.jpg`;
};

export const ensureDirectoryExists = async (
    filePath: string
): Promise<void> => {
    const dir = path.dirname(filePath);
    try {
        await fsPromises.access(dir);
    } catch {
        await fsPromises.mkdir(dir, { recursive: true });
    }
};
