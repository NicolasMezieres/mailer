import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SendMailDTO } from './dto';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;
  constructor(private readonly config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.config.get('SMTP_HOST'),
      port: Number(this.config.get('SMTP_PORT')),
      secure: process.env.MAILER_SECURE === 'false',
      auth: {
        user: this.config.get('SMTP_EMAIL'),
        pass: this.config.get('SMTP_PASSWORD'),
      },
    });
  }
  async sendMessage(dto: SendMailDTO) {
    await this.transporter.sendMail({
      from: this.config.get('SMTP_EMAIL'),
      replyTo: dto.email,
      to: this.config.get('SMTP_EMAIL'),
      subject: dto.subject,
      html: `<html><body><h1>Email Client :  ${dto.email}</h1>
                <p>${dto.message}</p>
                </body
              </html>`,
    });
    return { message: 'The email was sent successfully.' };
  }
}
