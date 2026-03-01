export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export const successResponse = <T>(
  data: T,
  message = "Success"
): ApiResponse<T> => ({
  success: true,
  message,
  data,
});

export const errorResponse = (
  error: string,
  message = "Something went wrong"
): ApiResponse => ({
  success: false,
  message,
  error,
});
