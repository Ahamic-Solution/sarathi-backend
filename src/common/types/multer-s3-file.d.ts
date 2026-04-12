// src/common/types/multer-s3-file.d.ts
export interface MulterS3File {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  bucket: string;
  key: string;
  acl?: string;
  contentType: string;
  contentDisposition?: string;
  storageClass?: string;
  serverSideEncryption?: string;
  metadata?: any;
  location?: string;
  etag?: string;
}
