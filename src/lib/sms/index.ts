export interface SMSProvider {
  sendSMS(phone: string, message: string): Promise<void>;
}
