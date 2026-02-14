import { Controller, Get, Post, UseInterceptors, UploadedFile, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { join, extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

@Controller('uploads')
export class UploadsController {
    @Get()
    getDirectory() {
        throw new NotFoundException('File not found');
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    @UseInterceptors(FileInterceptor('file', {
        limits: {
            fileSize: 10 * 1024 * 1024, // 10MB
        },
        fileFilter: (req, file, cb) => {
            try {
                const ext = extname(file.originalname).toLowerCase();
                const isValidMime = ALLOWED_MIME_TYPES.includes(file.mimetype);
                const isValidExt = ALLOWED_EXTENSIONS.includes(ext);
                
                if (isValidMime && isValidExt) {
                    cb(null, true);
                } else {
                    console.error('File upload rejected:', {
                        filename: file.originalname,
                        mimetype: file.mimetype,
                        extension: ext,
                        validMime: isValidMime,
                        validExt: isValidExt
                    });
                    cb(new BadRequestException(`Only image files (jpg, jpeg, png, webp, gif) are allowed. Got: ${file.mimetype}, extension: ${ext}`), false);
                }
            } catch (error) {
                console.error('File filter error:', error);
                cb(error as Error, false);
            }
        },
        storage: diskStorage({
            destination: (req, file, cb) => {
                const uploadPath = join(process.cwd(), 'uploads');
                if (!existsSync(uploadPath)) {
                    mkdirSync(uploadPath, { recursive: true });
                }
                cb(null, uploadPath);
            },
            filename: (req, file, cb) => {
                const randomName = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                return cb(null, `${randomName}${extname(file.originalname)}`);
            }
        })
    }))
    uploadFile(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            console.error('Upload failed: No file received');
            throw new BadRequestException('File is required');
        }
        
        console.log('File uploaded successfully:', {
            filename: file.filename,
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: file.size
        });
        
        return {
            url: `${process.env.API_URL || 'http://localhost:3000'}/uploads/${file.filename}`,
        };
    }
}
