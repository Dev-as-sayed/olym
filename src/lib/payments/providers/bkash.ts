import crypto from "crypto";
import { BasePaymentProvider } from "./base";
import {
  PaymentInitiateRequest,
  PaymentInitiateResponse,
  PaymentVerifyRequest,
} from "@/types/payment";

export class BkashPaymentProvider extends BasePaymentProvider {
  private readonly baseUrl =
    process.env.BKASH_BASE_URL ||
    "https://tokenized.sandbox.bka.sh/v1.2.0-beta";

  private readonly appKey = process.env.BKASH_APP_KEY!;
  private readonly appSecret = process.env.BKASH_APP_SECRET!;
  private readonly username = process.env.BKASH_USERNAME!;
  private readonly password = process.env.BKASH_PASSWORD!;

  private async getToken(): Promise<string> {
    const res = await fetch(`${this.baseUrl}/tokenized/checkout/token/grant`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        username: this.username,
        password: this.password,
      },
      body: JSON.stringify({
        app_key: this.appKey,
        app_secret: this.appSecret,
      }),
    });

    const data = await res.json();
    return data.id_token;
  }

  async initiatePayment(
    request: PaymentInitiateRequest,
  ): Promise<PaymentInitiateResponse> {
    const token = await this.getToken();
    const reference = this.generateReference(request.orderId);

    const res = await fetch(`${this.baseUrl}/tokenized/checkout/create`, {
      method: "POST",
      headers: {
        Authorization: token,
        "X-APP-Key": this.appKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mode: "0011",
        payerReference: request.senderPhone,
        callbackURL: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/payment/bkash`,
        amount: request.amount.toString(),
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: reference,
      }),
    });

    const data = await res.json();

    if (data.statusCode !== "0000") {
      throw new Error(data.statusMessage);
    }

    return {
      success: true,
      paymentId: data.paymentID,
      checkoutUrl: data.bkashURL,
      transactionId: data.trxID,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
    };
  }

  async verifyPayment(req: PaymentVerifyRequest): Promise<boolean> {
    const token = await this.getToken();

    const res = await fetch(
      `${this.baseUrl}/tokenized/checkout/payment/status/${req.paymentId}`,
      {
        method: "POST",
        headers: {
          Authorization: token,
          "X-APP-Key": this.appKey,
        },
      },
    );

    const data = await res.json();

    return data.transactionStatus === "Completed";
  }

  async validateWebhook(payload: any, signature: string): Promise<boolean> {
    const secret = process.env.BKASH_WEBHOOK_SECRET!;
    const calculated = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(payload))
      .digest("hex");

    return calculated === signature;
  }
}
