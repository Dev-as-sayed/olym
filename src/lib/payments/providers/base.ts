import {
  PaymentInitiateRequest,
  PaymentInitiateResponse,
  PaymentVerifyRequest,
} from "@/types/payment";

export abstract class BasePaymentProvider {
  abstract initiatePayment(
    request: PaymentInitiateRequest,
  ): Promise<PaymentInitiateResponse>;

  abstract verifyPayment(request: PaymentVerifyRequest): Promise<boolean>;

  abstract validateWebhook(payload: any, signature: string): Promise<boolean>;

  protected generateReference(orderId: string): string {
    return `INV-${orderId}-${Date.now()}`;
  }
}
