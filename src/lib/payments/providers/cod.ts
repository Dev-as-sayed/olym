import {
  PaymentInitiateRequest,
  PaymentInitiateResponse,
  PaymentVerifyRequest,
} from "@/types/payment";
import { BasePaymentProvider } from "./base";

export class CODPaymentProvider extends BasePaymentProvider {
  async initiatePayment(
    request: PaymentInitiateRequest,
  ): Promise<PaymentInitiateResponse> {
    // COD doesn't require online payment
    return {
      success: true,
      paymentId: `COD-${request.orderId}`,
      instructions: "Pay when your order is delivered",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    };
  }

  async verifyPayment(request: PaymentVerifyRequest): Promise<boolean> {
    // COD is always "paid" when initiated (payment happens on delivery)
    return true;
  }

  async validateWebhook(payload: any, signature: string): Promise<boolean> {
    // COD doesn't have webhooks
    return true;
  }
}
