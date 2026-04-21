import { Test, TestingModule } from '@nestjs/testing';
import { MailService } from './mail.service';
import { MailModule } from './mail.module';

describe('mailService', () => {
  let service: MailService;
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [MailModule],
    }).compile();
    service = moduleFixture.get<MailService>(MailService);
  });
  it('Should be defined', () => {
    expect(service).toBeDefined();
  });
  describe('Send Message', () => {
    it('Should return a message', async () => {
      const dtoMessage = {
        email: 'email',
        subject: 'subject',
        message: 'message',
      };
      const transporter = jest
        .spyOn(service['transporter'], 'sendMail')
        .mockResolvedValue(true);
      await expect(service.sendMessage(dtoMessage)).resolves.toEqual({
        message: 'The email was sent successfully.',
      });
      expect(transporter).toHaveBeenCalled();
    });
  });
});
