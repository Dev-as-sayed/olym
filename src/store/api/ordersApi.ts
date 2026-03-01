import { CreateOrderInput, Order, PaymentMethod } from "@/types/order";
import { baseApi } from "./baseApi";
import { Payment } from "@/generated/prisma/client";

export interface CreateOrderRequest {
  addressId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  paymentMethod: PaymentMethod;
  deliveryFee?: number;
  senderPhone?: string;
}

export interface InitiatePaymentRequest {
  orderId: string;
  senderPhone: string;
  amount: number;
}

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 🔹 USER → Get own orders | ADMIN → Get all orders
    getOrders: builder.query<Order[], void>({
      query: () => "/orders",
      providesTags: [{ type: "Orders", id: "LIST" }],
    }),
    // 🔹 USER → Get own orders | ADMIN → Get all orders
    getAllOrders: builder.query<any[], void>({
      query: () => "/admin/orders",
      providesTags: ["Orders"],
    }),

    // 🔹 USER → Get single order

    getOrderById: builder.query<Order, string>({
      query: (orderId) => `/orders/${orderId}`,
      providesTags: (result, error, id) => [{ type: "Orders", id }],
    }),

    // 🔹 USER → Create order
    createOrder: builder.mutation<Order, CreateOrderRequest>({
      query: (data) => ({
        url: "/orders",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Order", "Cart"],
    }),

    // Verify Payment
    verifyPayment: builder.mutation<
      { success: boolean; message: string; payment: Payment },
      string
    >({
      query: (paymentId) => ({
        url: `/payments/${paymentId}/verify`,
        method: "POST",
      }),
      invalidatesTags: ["Payment", "Order"],
    }),

    // 🔹 ADMIN → Confirm order
    confirmOrder: builder.mutation<any, { orderId: string }>({
      query: ({ orderId }) => ({
        url: "/orders/confirm",
        method: "POST",
        body: { orderId },
      }),
      invalidatesTags: ["Orders"],
    }),

    // 🔹 ADMIN → Update order status
    updateOrder: builder.mutation<
      any,
      {
        orderId: string;
        data: any;
      }
    >({
      query: ({ orderId, data }) => ({
        url: `/orders/${orderId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const {
  useGetAllOrdersQuery,
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useVerifyPaymentMutation,
  useConfirmOrderMutation,
  useUpdateOrderMutation,
} = ordersApi;
