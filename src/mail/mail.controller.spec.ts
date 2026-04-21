import { Test, TestingModule } from '@nestjs/testing';
import { MailModule } from './mail.module';
import { MailController } from './mail.controller';
import { MailService } from './mail.service';
describe('MailController', () => {
  let controller: MailController;
  let service: MailService;
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [MailModule],
    }).compile();
    controller = moduleFixture.get<MailController>(MailController);
    service = moduleFixture.get<MailService>(MailService);
    jest.spyOn(service['transporter'], 'sendMail').mockResolvedValue(true);
  });
  it('Should be defined', () => {
    expect(controller).toBeDefined();
  });
  describe('Send Email', () => {
    it('Should return message', async () => {
      const mockDTO = {
        email: 'email',
        subject: 'subject',
        message: 'message',
      };
      await expect(controller.sendEmail(mockDTO)).resolves.toEqual({
        message: 'The email was sent successfully.',
      });
    });
  });
});
