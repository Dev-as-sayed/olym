// hooks/useProfileRTK.ts
import { useMemo } from "react";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetProfileStatsQuery,
  useGetOrdersQuery,
  useGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useGetReviewsQuery,
  useGetPaymentsQuery,
  useUploadProfileImageMutation,
  useChangePasswordMutation,
  useGetOrderAnalyticsQuery,
} from "@/store/api/profileApi";
import { Address } from "@/generated/prisma/client";

// Profile
export const useProfile = () => {
  const { data, isLoading, isError, refetch } = useGetProfileQuery();

  return {
    profile: data,
    isLoading,
    isError,
    refetch,
    hasProfile: !!data,
  };
};

export const useProfileUpdate = () => {
  const [updateProfile, { isLoading, isError, isSuccess, reset }] =
    useUpdateProfileMutation();

  return {
    updateProfile,
    isLoading,
    isError,
    isSuccess,
    reset,
  };
};

// Statistics
export const useProfileStats = () => {
  const { data, isLoading, isError, refetch } = useGetProfileStatsQuery();

  return {
    stats: data,
    isLoading,
    isError,
    refetch,
  };
};

// Orders with pagination
export const useOrders = (page = 1, limit = 10, status?: string) => {
  const { data, isLoading, isError, refetch } = useGetOrdersQuery(
    { page, limit, status },
    { refetchOnMountOrArgChange: true },
  );

  return {
    orders: data?.items || [],
    pagination: data?.pagination,
    isLoading,
    isError,
    refetch,
  };
};

// Addresses
export const useAddresses = () => {
  const { data, isLoading, isError, refetch } = useGetAddressesQuery();

  return {
    addresses: data || [],
    isLoading,
    isError,
    refetch,
  };
};

export const useAddressManagement = () => {
  const [addAddress, { isLoading: isAdding }] = useAddAddressMutation();
  const [updateAddress, { isLoading: isUpdating }] = useUpdateAddressMutation();
  const [deleteAddress, { isLoading: isDeleting }] = useDeleteAddressMutation();

  return {
    addAddress,
    updateAddress,
    deleteAddress,
    isLoading: isAdding || isUpdating || isDeleting,
  };
};

// Reviews
export const useReviews = (page = 1, limit = 10) => {
  const { data, isLoading, isError, refetch } = useGetReviewsQuery(
    { page, limit },
    { refetchOnMountOrArgChange: true },
  );

  return {
    reviews: data?.items || [],
    pagination: data?.pagination,
    isLoading,
    isError,
    refetch,
  };
};

// Payments
export const usePayments = () => {
  const { data, isLoading, isError, refetch } = useGetPaymentsQuery();

  return {
    payments: data || [],
    isLoading,
    isError,
    refetch,
  };
};

// Image Upload
export const useProfileImage = () => {
  const [uploadImage, { isLoading, isError, isSuccess, reset }] =
    useUploadProfileImageMutation();

  return {
    uploadImage,
    isLoading,
    isError,
    isSuccess,
    reset,
  };
};

// Password Change
export const useChangePassword = () => {
  const [changePassword, { isLoading, isError, isSuccess, reset }] =
    useChangePasswordMutation();

  return {
    changePassword,
    isLoading,
    isError,
    isSuccess,
    reset,
  };
};

// Analytics
export const useOrderAnalytics = (year?: number) => {
  const { data, isLoading, isError, refetch } = useGetOrderAnalyticsQuery(
    { year },
    { refetchOnMountOrArgChange: true },
  );

  return {
    analytics: data,
    isLoading,
    isError,
    refetch,
  };
};

// Combined hook for dashboard
export const useDashboardData = () => {
  const { profile, isLoading: profileLoading } = useProfile();
  const { stats, isLoading: statsLoading } = useProfileStats();
  const { orders, pagination, isLoading: ordersLoading } = useOrders(1, 5);
  const { addresses, isLoading: addressesLoading } = useAddresses();

  const isLoading =
    profileLoading || statsLoading || ordersLoading || addressesLoading;

  const dashboardData = useMemo(() => {
    if (isLoading) return null;

    return {
      profile,
      stats,
      recentOrders: orders,
      recentOrdersPagination: pagination,
      addresses,
    };
  }, [profile, stats, orders, pagination, addresses, isLoading]);

  return {
    dashboardData,
    isLoading,
    hasData: !!dashboardData,
  };
};

// Optimistic updates example for address management
export const useOptimisticAddressUpdate = () => {
  const { addresses, isLoading, refetch } = useAddresses();
  const [updateAddress, updateResult] = useUpdateAddressMutation();

  const optimisticUpdate = async (id: string, updates: Partial<Address>) => {
    // Get current addresses for rollback
    const previousAddresses = addresses;

    // Optimistic update
    const updatedAddresses = addresses?.map((addr) =>
      addr.id === id ? { ...addr, ...updates } : addr,
    );

    try {
      // Make API call
      await updateAddress({ id, ...updates }).unwrap();
      // Refetch to ensure data is correct
      refetch();
    } catch (error) {
      // Rollback on error
      console.error("Failed to update address:", error);
      // In real app, you might want to show an error message
      throw error;
    }
  };

  return {
    optimisticUpdate,
    isLoading: isLoading || updateResult.isLoading,
  };
};
