import { baseApi } from "./baseApi";

export const inquiryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * USER — Create Inquiry
     */
    createInquiry: builder.mutation<any, any>({
      query: (data) => ({
        url: "/inquiries",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Inquiry"],
    }),

    /**
     * USER — Get My Inquiries
     */
    getUserInquiries: builder.query<any[], { userId: string }>({
      query: ({ userId }) => ({
        url: "/inquiries/user",
        params: { userId },
      }),
      providesTags: ["Inquiry"],
    }),

    /**
     * ADMIN — Get All Inquiries
     */
    getAllInquiries: builder.query<
      any[],
      { status?: string; priority?: string }
    >({
      query: (params) => ({
        url: "/inquiries",
        params,
      }),
      providesTags: ["Inquiry"],
    }),

    /**
     * GET Single Inquiry
     */
    getInquiryById: builder.query<any, string>({
      query: (id) => `/inquiries/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Inquiry", id }],
    }),

    /**
     * ADMIN — Update Inquiry Status
     */
    updateInquiryStatus: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/inquiries/${id}/status`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_r, _e, { id }) => [{ type: "Inquiry", id }],
    }),

    /**
     * ADMIN — Delete Inquiry (optional)
     */
    deleteInquiry: builder.mutation<void, string>({
      query: (id) => ({
        url: `/inquiries/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Inquiry"],
    }),
  }),
});

export const {
  useCreateInquiryMutation,
  useGetUserInquiriesQuery,
  useGetAllInquiriesQuery,
  useGetInquiryByIdQuery,
  useUpdateInquiryStatusMutation,
  useDeleteInquiryMutation,
} = inquiryApi;
