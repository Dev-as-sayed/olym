import crypto from "crypto";
import { BasePaymentProvider } from "./base";
import {
  PaymentInitiateRequest,
  PaymentInitiateResponse,
  PaymentVerifyRequest,
} from "@/types/payment";

export class RocketPaymentProvider extends BasePaymentProvider {
  async initiatePayment(
    request: PaymentInitiateRequest,
  ): Promise<PaymentInitiateResponse> {
    const reference = this.generateReference(request.orderId);

    return {
      success: true,
      paymentId: reference,
      instructions: "Pay via Rocket USSD",
      transactionId: reference,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000),
    };
  }

  async verifyPayment(_: PaymentVerifyRequest): Promise<boolean> {
    return true;
  }

  async validateWebhook(payload: any, signature: string): Promise<boolean> {
    const secret = process.env.ROCKET_WEBHOOK_SECRET!;
    const calculated = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(payload))
      .digest("hex");

    return calculated === signature;
  }
}
