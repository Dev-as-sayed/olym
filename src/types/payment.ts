import { PaymentMethod, PaymentStatus } from "./order";

export interface PaymentInitRequest {
  orderId: string;
  method: PaymentMethod;
}

export interface PaymentResponse {
  paymentId: string;
  orderId: string;
  method: PaymentMethod;
  status: PaymentStatus;
  redirectUrl?: string;
}

export interface PaymentInitiateRequest {
  orderId: string;
  method: PaymentMethod;
  senderPhone: string;
  amount: number;
}

export interface PaymentInitiateResponse {
  success: boolean;
  paymentId: string;
  checkoutUrl?: string; // For redirect-based flows
  instructions?: string; // For manual payment (e.g., "Send money to 017XX...")
  transactionId?: string;
  expiresAt?: Date;
}

export interface PaymentVerifyRequest {
  paymentId: string;
  transactionId?: string;
}

export interface PaymentWebhookPayload {
  orderId: string;
  transactionId: string;
  status: "SUCCESS" | "FAILED" | "CANCELLED";
  amount: number;
  senderPhone?: string;
  receiverPhone?: string;
  reference?: string;
  rawResponse: any;
}
