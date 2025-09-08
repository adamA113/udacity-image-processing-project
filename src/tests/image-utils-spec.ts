import { promises as fsPromises, Dirent } from 'fs';
import { resizeImage } from '../utils/image-utils';
import {
    getAvailableImages,
    validateImageData,
    getResizedImagePath,
} from '../utils/image-utils';
import { ImageModel } from '../models/image.model';

describe('Image Utils', () => {
    describe('getAvailableImages', () => {
        it('should return list of image names without extensions', async () => {
            spyOn(fsPromises, 'readdir').and.resolveTo([
                'fjord.jpg',
                'santorini.png',
            ] as unknown as Dirent<Buffer<ArrayBufferLike>>[]);
            const result = await getAvailableImages();
            expect(result).toEqual(['fjord', 'santorini']);
        });

        it('should return empty array if readdir throws', async () => {
            spyOn(fsPromises, 'readdir').and.rejectWith(new Error('fail'));
            const result = await getAvailableImages();
            expect(result).toEqual([]);
        });
    });

    describe('validateImageData', () => {
        beforeEach(() => {
            spyOn(fsPromises, 'readdir').and.resolveTo([
                'fjord.jpg',
            ] as unknown as Dirent<Buffer<ArrayBufferLike>>[]);
        });

        it('should return error if name is missing', async () => {
            const imageData = {
                name: '',
                width: '200',
                height: '200',
            } as ImageModel;
            const result = await validateImageData(imageData);
            expect(result?.message).toContain('Image name is required');
        });

        it('should return error if name not in available images', async () => {
            const imageData = {
                name: 'unknown',
                width: '200',
                height: '200',
            } as ImageModel;
            const result = await validateImageData(imageData);
            expect(result?.status).toBe(404);
        });

        it('should return error if width missing', async () => {
            const imageData = {
                name: 'fjord',
                width: '',
                height: '200',
            } as ImageModel;
            const result = await validateImageData(imageData);
            expect(result?.message).toContain('Image width is required');
        });

        it('should return error if height missing', async () => {
            const imageData = {
                name: 'fjord',
                width: '200',
                height: '',
            } as ImageModel;
            const result = await validateImageData(imageData);
            expect(result?.message).toContain('Image height is required');
        });

        it('should return null for valid data', async () => {
            const imageData = {
                name: 'fjord',
                width: '200',
                height: '200',
            } as ImageModel;
            const result = await validateImageData(imageData);
            expect(result).toBeNull();
        });
    });

    describe('images processing testing', () => {
        it('test that image resizing resolves when valid parameters are used', async () => {
            await expectAsync(resizeImage('fjord', 250, 250)).toBeResolved();
        });
        it('test that image resizing with inexistent file rejects', async () => {
            await expectAsync(
                resizeImage('fjord_', 250, 250)
            ).toBeRejectedWithError();
        });
        it('test that image resizing with 0 width rejects', async () => {
            await expectAsync(
                resizeImage('fjord', 0, 250)
            ).toBeRejectedWithError();
        });
        it('test that image resizing with 0 height rejects', async () => {
            await expectAsync(
                resizeImage('fjord', 250, 0)
            ).toBeRejectedWithError();
        });
    });

    describe('getResizedImagePath', () => {
        it('should return correct resized image path', () => {
            const result = getResizedImagePath('fjord', 200, 300);
            expect(result).toContain('src/images/resized/fjord200-300.jpg');
        });
    });
});
