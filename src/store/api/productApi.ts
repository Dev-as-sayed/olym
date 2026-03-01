import { baseApi } from "./baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // getProducts: builder.query<any[], void>({
    //   query: () => "/products",
    //   providesTags: ["Products"],
    // }),

    getProducts: builder.query({
      query: (params) => ({
        url: "/products",
        params: {
          page: params?.page || 1,
          limit: params?.limit || 12,
          category: params?.category,
          q: params?.search,
          sort: params?.sort,
          minPrice: params?.minPrice,
          maxPrice: params?.maxPrice,
          inStock: params?.inStock,
          excludeOutOfStock: params?.excludeOutOfStock,
          featured: params?.featured,
        },
      }),
      providesTags: ["Products"],
    }),

    getNewArrivals: builder.query<any[], { limit?: number }>({
      query: ({ limit = 16 }) => `/products/new?limit=${limit}`,
      providesTags: ["Products"],
    }),

    getProductBySlug: builder.query<any, string>({
      query: (slug) => `/products/${slug}`,
      providesTags: (_r, _e, slug) => [{ type: "Products", id: slug }],
    }),

    createProduct: builder.mutation<any, any>({
      query: (data) => ({
        url: "/products",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Products"],
    }),

    updateProduct: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/products/product/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_r, _e, { id }) => [{ type: "Products", id }],
    }),

    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: `/products/product/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetNewArrivalsQuery,
  useGetProductBySlugQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
