import { SMSProvider } from "./index";
import Twilio from "twilio";

const client = Twilio(process.env.TWILIO_SID!, process.env.TWILIO_TOKEN!);

export class TwilioSMSProvider implements SMSProvider {
  async sendSMS(phone: string, message: string) {
    await client.messages.create({
      body: message,
      from: process.env.TWILIO_FROM!,
      to: phone,
    });
  }
}
