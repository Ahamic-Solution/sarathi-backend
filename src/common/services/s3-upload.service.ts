import { S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import * as multer from 'multer';
import * as multerS3 from 'multer-s3';
import { MulterS3File } from '../types/multer-s3-file';

const FIELD_CONFIG: Record<string, { folder: string; maxCount: number }> = {
  profile_image: { folder: 'uploads/images/profile', maxCount: 1 },
  category_image: { folder: 'uploads/images/category', maxCount: 1 },
  product_image: { folder: 'uploads/images/product_image', maxCount: 5 },
  review_image: { folder: 'uploads/images/review_image', maxCount: 3 },
  video: { folder: 'uploads/videos', maxCount: 1 },
  // add more fields here...
};

@Injectable()
export class S3UploadService {
  private s3: S3Client;

  constructor() {
    this.s3 = new S3Client({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
      },
    });
  }

  getCloudFrontUrl = (s3FilePath: string): string => {
    return `${process.env.CLOUDFRONT_URL}/${s3FilePath}`;
  };

  getMulterStorage() {
    return multerS3({
      s3: this.s3,
      bucket: process.env.AWS_S3_BUCKET_NAME || 'your-bucket',
      contentType: (req, file, cb) => {
        cb(null, file.mimetype); // force the file MIME type
      },
      key: (req, file, cb) => {
        const config = FIELD_CONFIG[file.fieldname] || {
          folder: 'uploads',
          maxCount: 1,
        };
        const sanitized =
          Date.now() +
          '-' +
          file.originalname.replace(/\s+/g, '_').replace(/[^\w.-]+/g, '');
        cb(null, `${config.folder}/${sanitized}`);
      },
    });
  }

  // Reusable multer upload
  getUploadMiddleware(fieldNames: string[]) {
    const fields = fieldNames.map((field) => ({
      name: field,
      maxCount: FIELD_CONFIG[field]?.maxCount || 1,
    }));

    const upload = multer({
      storage: this.getMulterStorage(),
      fileFilter: (req, file, cb) => {
        const allowedTypes = [
          'image/jpeg',
          'image/png',
          'image/jpg',
          'image/webp',
          'image/avif',
          'video/mp4',
          'video/mov',
          'video/quicktime',
          'video/mpeg',
          'video/ogg',
          'video/webm',
          'audio/mpeg',
          'audio/mp3',
          'audio/wav',
          'audio/x-wav',
          'audio/ogg',
          'audio/webm',
          'audio/aac',
          'audio/flac',
          'audio/x-m4a',
          'audio/mp4',
          'application/pdf',
        ];
        if (allowedTypes.includes(file.mimetype)) cb(null, true);
        else cb(new Error('Invalid file type'));
      },
      limits: { fileSize: 50 * 1024 * 1024 },
    }).fields(fields);

    return (req, res, next) => {
      upload(req, res, (err) => {
        if (err) return next(err);

        // Map S3 keys to CloudFront URLs
        if (req.files) {
          for (const field in req.files) {
            req.body[field] = (req.files[field] as MulterS3File[]).map((file) =>
              this.getCloudFrontUrl(file.key),
            );
          }
        }

        next();
      });
    };
  }
}
