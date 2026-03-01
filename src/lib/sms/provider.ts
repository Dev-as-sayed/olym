import { MockSMSProvider } from "./mock.provider";
import { TwilioSMSProvider } from "./twilio.provider";

export const smsProvider =
  process.env.NODE_ENV === "production"
    ? new TwilioSMSProvider()
    : new MockSMSProvider();
