import { baseApi } from "./baseApi";

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  address: string;
}

export interface CreateAddressRequest {
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  address: string;
}

export const addressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAddresses: builder.query<Address[], void>({
      query: () => ({
        url: "/addresses",
        method: "GET",
      }),
      providesTags: ["Address"],
    }),

    createAddress: builder.mutation<Address, CreateAddressRequest>({
      query: (data) => ({
        url: "/addresses",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Address"],
    }),
  }),
});

export const { useGetAddressesQuery, useCreateAddressMutation } = addressApi;
