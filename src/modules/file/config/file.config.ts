import { FileType } from '../enums/file-type.enum';

export const FILE_UPLOAD_CONFIG = {
  [FileType.PROFILE_IMAGE]: {
    path: 'uploads/images/profile',
    maxSize: 2 * 1024 * 1024, // 2MB
    maxCount: 1,
    allowedMimeTypes: ['image/jpeg', 'image/png'],
  },

  [FileType.PRODUCT_IMAGE]: {
    path: 'uploads/images/product',
    maxSize: 3 * 1024 * 1024,
    maxCount: 5,
    allowedMimeTypes: ['image/jpeg', 'image/png'],
  },

  [FileType.BOOK_PDF]: {
    path: 'uploads/files/books',
    maxSize: 10 * 1024 * 1024,
    maxCount: 1,
    allowedMimeTypes: ['application/pdf'],
  },

  [FileType.APPOINTMENT_FILE]: {
    path: 'uploads/files/appointment',
    maxSize: 5 * 1024 * 1024,
    maxCount: 3,
    allowedMimeTypes: ['application/pdf'],
  },
};
