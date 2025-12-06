
import crypto from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const IV_LENGTH = parseInt(process.env.IV_LENGTH || '16', 10);

@Injectable()
export class CryptoService {
  constructor(private configService: ConfigService) {}

  private getKey(): Buffer {
    const key = this.configService.get<string>('ENCRYPTION_SECRET_KEY');
    if (!key) throw new Error('ENCRYPTION_SECRET_KEY is missing in .env');
    return Buffer.from(key, 'hex');
  }

  encrypt(text: string): string {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv('aes-256-cbc', this.getKey(), iv);
    let encryptedData = cipher.update(text, 'utf-8', 'hex');
    encryptedData += cipher.final('hex');
    return `${iv.toString('hex')}:${encryptedData}`;
  }

  decrypt(encryptedData: string): string {
    const [ivHex, encryptedText] = encryptedData.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv('aes-256-cbc', this.getKey(), iv);
    let decryptedData = decipher.update(encryptedText, 'hex', 'utf8');
    decryptedData += decipher.final('utf-8');
    return decryptedData;
  }
}
