import { SMSProvider } from "./index";

export class MockSMSProvider implements SMSProvider {
  async sendSMS(phone: string, message: string) {
    console.log(`[MOCK SMS] ${phone}: ${message}`);
  }
}
