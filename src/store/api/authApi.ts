import { baseApi } from "./baseApi";

/* =========================
   REQUEST TYPES
========================= */

export interface RegisterPayload {
  name?: string;
  email?: string;
  phone?: string;
  password: string;
}

export interface LoginPayload {
  identifier: string;
  password?: string;
  otp?: string;
}

/* =========================
   AUTH API
========================= */

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 🔹 Register
    register: builder.mutation<
      { success: boolean; userId: string },
      RegisterPayload
    >({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
    }),

    // 🔹 Request OTP
    requestOtp: builder.mutation<
      { success: boolean; message: string },
      { phone: string }
    >({
      query: (body) => ({
        url: "/auth/request-otp",
        method: "POST",
        body,
      }),
    }),

    // 🔹 Verify OTP
    verifyOtp: builder.mutation<
      { success: boolean; message: string },
      { phone: string; otp: string }
    >({
      query: (body) => ({
        url: "/auth/verify-otp",
        method: "POST",
        body,
      }),
    }),

    // 🔹 Forgot Password
    forgotPassword: builder.mutation<{ success: boolean }, { email: string }>({
      query: (body) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body,
      }),
    }),

    // 🔹 Reset Password
    resetPassword: builder.mutation<
      { success: boolean },
      { token: string; password: string }
    >({
      query: (body) => ({
        url: "/auth/reset-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
