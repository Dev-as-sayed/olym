import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../rootReducer";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    // baseUrl: process.env.NEXT_PUBLIC_API_URL,
    baseUrl: "/api",
    credentials: "include",
    // prepareHeaders: (headers, { getState }) => {
    //   const token = (getState() as RootState).auth?.accessToken;

    //   if (token) {
    //     headers.set("authorization", `Bearer ${token}`);
    //   }

    //   return headers;
    // },
  }),
  tagTypes: [
    "User",
    "Order",
    "Payment",
    "Products",
    "Categories",
    "UploadSignature",
    "CloudinaryImages",
    "ReviewImages",
    "ProductImages",
    "Orders",
    "Profile",
    "Address",
    "Review",
    "Cart",
    "Inquiry",
  ],
  endpoints: () => ({}),
});
