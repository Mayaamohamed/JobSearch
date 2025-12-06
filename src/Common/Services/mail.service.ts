import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail', 
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, 
      },
    });
  }

  async sendEmail(to: string, subject: string, html: string) {
    try {
      const info = await this.transporter.sendMail({
        from: `"My App" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
      });

      return info;
    } catch (error) {
      console.error('Email send error:', error);
      throw error;
    }
  }

  async sendVerificationEmail(email: string, otp: string) {
    const html = `
    <h2>Verify your email</h2>
    <p>Use the Otp below to verify your account:</p>
    <p><b>${otp}</b></p>
    <p>This OTP expires in 10 minutes</p>`
 return this.sendEmail(email, 'Email Verification', html)
  }
  }