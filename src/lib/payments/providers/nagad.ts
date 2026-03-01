import crypto from "crypto";
import { BasePaymentProvider } from "./base";
import {
  PaymentInitiateRequest,
  PaymentInitiateResponse,
  PaymentVerifyRequest,
} from "@/types/payment";

export class NagadPaymentProvider extends BasePaymentProvider {
  private readonly baseUrl =
    process.env.NAGAD_BASE_URL || "https://api.mynagad.com";

  private readonly merchantId = process.env.NAGAD_MERCHANT_ID!;
  private readonly merchantNumber = process.env.NAGAD_MERCHANT_NUMBER!;

  async initiatePayment(
    request: PaymentInitiateRequest,
  ): Promise<PaymentInitiateResponse> {
    const reference = this.generateReference(request.orderId);

    return {
      success: true,
      paymentId: reference,
      checkoutUrl: "https://nagad.com/checkout/" + reference,
      instructions: `Send ${request.amount} BDT to ${this.merchantNumber}`,
      transactionId: reference,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    };
  }

  async verifyPayment(_: PaymentVerifyRequest): Promise<boolean> {
    return true;
  }

  async validateWebhook(payload: any, signature: string): Promise<boolean> {
    const secret = process.env.NAGAD_WEBHOOK_SECRET!;
    const calculated = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(payload))
      .digest("hex");

    return calculated === signature;
  }
}
