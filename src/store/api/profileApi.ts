// store/api/profileApi.ts
import { baseApi } from "./baseApi";
import type {
  UserProfile,
  Address,
  OrderSummary,
  ReviewSummary,
  PaymentSummary,
  ProfileStatistics,
} from "@/types/profile";

// Extend the base API with profile endpoints
export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get complete user profile
    getProfile: builder.query<UserProfile, void>({
      query: () => "/profile",
      providesTags: ["Profile"],
      transformResponse: (response: { data: { user: UserProfile } }) =>
        response.data.user,
    }),

    // Update user profile
    updateProfile: builder.mutation<UserProfile, Partial<UserProfile>>({
      query: (data) => ({
        url: "/profile",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Profile"],
      transformResponse: (response: { data: UserProfile }) => response.data,
    }),

    // Get profile statistics
    getProfileStats: builder.query<ProfileStatistics, void>({
      query: () => "/profile/stats",
      providesTags: ["Profile"],
      transformResponse: (response: { data: ProfileStatistics }) =>
        response.data,
    }),

    // Get user orders with pagination
    getOrders: builder.query<
      { items: OrderSummary[]; pagination: any },
      { page?: number; limit?: number; status?: string }
    >({
      query: ({ page = 1, limit = 10, status }) => ({
        url: "/profile/orders",
        params: { page, limit, status },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({
                type: "Order" as const,
                id,
              })),
              { type: "Order", id: "LIST" },
            ]
          : [{ type: "Order", id: "LIST" }],
      transformResponse: (response: {
        data: { orders: OrderSummary[]; pagination: any };
      }) => ({
        items: response.data.orders,
        pagination: response.data.pagination,
      }),
    }),

    // Get single order by ID
    getOrder: builder.query<OrderSummary, string>({
      query: (id) => `/profile/orders/${id}`,
      providesTags: (result, error, id) => [{ type: "Order", id }],
      transformResponse: (response: { data: OrderSummary }) => response.data,
    }),

    // Get user addresses
    getAddresses: builder.query<Address[], void>({
      query: () => "/profile/addresses",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Address" as const, id })),
              { type: "Address", id: "LIST" },
            ]
          : [{ type: "Address", id: "LIST" }],
      transformResponse: (response: { data: Address[] }) => response.data,
    }),

    // Add new address
    addAddress: builder.mutation<Address, Omit<Address, "id" | "createdAt">>({
      query: (data) => ({
        url: "/profile/addresses",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "Address", id: "LIST" }],
      transformResponse: (response: { data: Address }) => response.data,
    }),

    // Update address
    updateAddress: builder.mutation<Address, Partial<Address> & { id: string }>(
      {
        query: ({ id, ...data }) => ({
          url: "/profile/addresses",
          method: "PUT",
          body: { id, ...data },
        }),
        invalidatesTags: (result, error, { id }) => [
          { type: "Address", id },
          { type: "Address", id: "LIST" },
        ],
        transformResponse: (response: { data: Address }) => response.data,
      },
    ),

    // Delete address
    deleteAddress: builder.mutation<void, string>({
      query: (id) => ({
        url: `/profile/addresses?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Address", id },
        { type: "Address", id: "LIST" },
      ],
    }),

    // Get user reviews
    getReviews: builder.query<
      { items: ReviewSummary[]; pagination: any },
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 10 }) => ({
        url: "/profile/reviews",
        params: { page, limit },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({
                type: "Review" as const,
                id,
              })),
              { type: "Review", id: "LIST" },
            ]
          : [{ type: "Review", id: "LIST" }],
      transformResponse: (response: {
        data: { reviews: ReviewSummary[]; pagination: any };
      }) => ({
        items: response.data.reviews,
        pagination: response.data.pagination,
      }),
    }),

    // Get user payments
    getPayments: builder.query<PaymentSummary[], void>({
      query: () => "/profile/payments",
      providesTags: ["Payment"],
      transformResponse: (response: { data: PaymentSummary[] }) =>
        response.data,
    }),

    // Upload profile image
    uploadProfileImage: builder.mutation<{ imageUrl: string }, FormData>({
      query: (formData) => ({
        url: "/profile/upload-image",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Profile"],
    }),

    // Change password
    changePassword: builder.mutation<
      { success: boolean; message: string },
      { currentPassword: string; newPassword: string }
    >({
      query: (data) => ({
        url: "/profile/change-password",
        method: "POST",
        body: data,
      }),
    }),

    // Get order analytics
    getOrderAnalytics: builder.query<
      {
        monthlyData: Array<{ month: string; orders: number; revenue: number }>;
        statusDistribution: Record<string, number>;
      },
      { year?: number }
    >({
      query: ({ year = new Date().getFullYear() }) => ({
        url: "/profile/analytics/orders",
        params: { year },
      }),
      transformResponse: (response: { data: any }) => response.data,
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useUpdateProfileMutation,
  useGetProfileStatsQuery,
  useLazyGetProfileStatsQuery,
  useGetOrdersQuery,
  useLazyGetOrdersQuery,
  useGetOrderQuery,
  useLazyGetOrderQuery,
  useGetAddressesQuery,
  useLazyGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useGetReviewsQuery,
  useLazyGetReviewsQuery,
  useGetPaymentsQuery,
  useLazyGetPaymentsQuery,
  useUploadProfileImageMutation,
  useChangePasswordMutation,
  useGetOrderAnalyticsQuery,
  useLazyGetOrderAnalyticsQuery,
} = profileApi;
