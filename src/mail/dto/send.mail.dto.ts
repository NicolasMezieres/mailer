import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SendMailDTO {
  @ApiProperty({ example: 'email@example.com' })
  @IsNotEmpty()
  @IsEmail()
  @IsString()
  @MaxLength(320)
  email: string = '';

  @ApiProperty({ example: 'Coucou !' })
  @IsNotEmpty()
  @IsString()
  message: string = '';

  @ApiProperty({ example: 'Subject of mail' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  subject: string = '';
}
