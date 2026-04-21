import { Body, Controller, Post } from '@nestjs/common';
import { MailService } from './mail.service';
import { SendMailDTO } from './dto';
import { Throttle } from '@nestjs/throttler';
import { ApiResponse } from '@nestjs/swagger';

@Controller('email')
export class MailController {
  constructor(private readonly mailService: MailService) {}
  @ApiResponse({ status: 201, description: 'Email send successfully' })
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('send')
  sendEmail(@Body() dto: SendMailDTO) {
    return this.mailService.sendMessage(dto);
  }
}
