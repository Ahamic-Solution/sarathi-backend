import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StorageService {
  private s3 = new S3Client({
    region: 'us-east-1',
    endpoint: 'https://sgp1.digitaloceanspaces.com',
    credentials: {
      accessKeyId: process.env.DO_KEY as string,
      secretAccessKey: process.env.DO_SECRET as string,
    },
  });

  private bucket = 'sarathi-files';

  async getUploadUrl(key: string, mimeType: string) {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: mimeType,
    });

    return getSignedUrl(this.s3, command, { expiresIn: 60 });
  }

  getPublicUrl(key: string) {
    return `https://${this.bucket}.sgp1.cdn.digitaloceanspaces.com/${key}`;
  }
}
