import { baseApi } from "./baseApi";

export interface Category {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
}

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * PUBLIC — Get all categories
     */
    getCategories: builder.query<Category[], void>({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),

    /**
     * ADMIN — Create category
     */
    createCategory: builder.mutation<Category, { name: string; slug: string }>({
      query: (body) => ({
        url: "/categories",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Categories", "Products"],
    }),

    /**
     * ADMIN — Update category
     */
    updateCategory: builder.mutation<
      Category,
      { slug: string; data: Partial<Category> }
    >({
      query: ({ slug, data }) => ({
        url: `/categories/${slug}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_r, _e, { slug }) => [
        { type: "Categories", id: slug },
        "Products",
      ],
    }),

    /**
     * ADMIN — Delete category
     */
    deleteCategory: builder.mutation<{ message: string }, string>({
      query: (slug) => ({
        url: `/categories/${slug}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Categories", "Products"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;
