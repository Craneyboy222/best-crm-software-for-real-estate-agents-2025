import AWS from 'aws-sdk';
import multer from 'multer';

// File upload service with S3 support
AWS.config.update({
  accessKeyId: 'your-access-key-id',
  secretAccessKey: 'your-secret-access-key',
  region: 'your-region'
});

const s3 = new AWS.S3();
const upload = multer({
  storage: multer.memoryStorage(),
});

export class FileService {
  static async uploadFile(req: Request, res: Response, next: NextFunction) {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const params = {
      Bucket: 'your-bucket-name',
      Key: file.originalname,
      Body: file.buffer,
      ContentType: file.mimetype
    };
    try {
      const data = await s3.upload(params).promise();
      res.status(200).json({ message: 'File uploaded successfully', data });
    } catch (error) {
      console.error('Error uploading file:', error);
      res.status(500).json({ error: 'File upload failed' });
    }
  }
}