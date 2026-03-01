import { BasePaymentProvider } from "./providers/base";
import { BkashPaymentProvider } from "./providers/bkash";
import { NagadPaymentProvider } from "./providers/nagad";
import { RocketPaymentProvider } from "./providers/rocket";

export type PaymentProviderType = "BKASH" | "NAGAD" | "ROCKET";

export class PaymentService {
  private providers: Record<PaymentProviderType, BasePaymentProvider>;

  constructor() {
    this.providers = {
      BKASH: new BkashPaymentProvider(),
      NAGAD: new NagadPaymentProvider(),
      ROCKET: new RocketPaymentProvider(),
    };
  }

  getProvider(type: PaymentProviderType): BasePaymentProvider {
    const provider = this.providers[type];

    if (!provider) {
      throw new Error(`Unsupported provider: ${type}`);
    }

    return provider;
  }

  async initiate(
    type: PaymentProviderType,
    payload: Parameters<BasePaymentProvider["initiatePayment"]>[0],
  ) {
    return this.getProvider(type).initiatePayment(payload);
  }

  async verify(
    type: PaymentProviderType,
    payload: Parameters<BasePaymentProvider["verifyPayment"]>[0],
  ) {
    return this.getProvider(type).verifyPayment(payload);
  }

  async validateWebhook(
    type: PaymentProviderType,
    payload: any,
    signature: string,
  ) {
    return this.getProvider(type).validateWebhook(payload, signature);
  }
}
