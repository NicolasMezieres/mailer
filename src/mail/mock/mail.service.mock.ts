export const mailServiceMock = {
  sendMessage: jest
    .fn()
    .mockResolvedValue({ message: 'The email was sent successfully.' }),
};
