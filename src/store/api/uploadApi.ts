import { baseApi } from "./baseApi";

export const uploadApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadImage: builder.mutation<{ url: string }, FormData>({
      query: (formData) => ({
        url: "/upload/users",
        method: "POST",
        body: formData,
      }),
    }),

    uploadProductsImage: builder.mutation<{ url: string }, FormData>({
      query: (formData) => ({
        url: "/upload/products",
        method: "POST",
        body: formData,
      }),
    }),

    deleteImage: builder.mutation<void, { publicId: string; context: string }>({
      query: ({ publicId, context }) => ({
        url: `/upload/delete`,
        method: "DELETE",
        body: { publicId, context },
      }),
    }),

    getUploadSignature: builder.query<
      any,
      { context: string; resourceId?: string }
    >({
      query: ({ context, resourceId }) => ({
        url: "/upload/signature",
        method: "POST",
        body: { context, resourceId },
      }),
    }),
  }),
});

export const {
  useUploadImageMutation,
  useUploadProductsImageMutation,
  useDeleteImageMutation,
  useGetUploadSignatureQuery,
} = uploadApi;
