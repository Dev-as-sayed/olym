"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import {
  ShoppingBag,
  MapPin,
  Star,
  Shield,
  Mail,
  Phone,
  Calendar,
  Edit,
  Upload,
  CheckCircle,
  XCircle,
  Package,
  Truck,
  CreditCard,
  LogOut,
  Bell,
  Heart,
  Eye,
  Trash2,
  Plus,
  Search,
  ChevronRight,
  Loader2,
} from "lucide-react";

import Image from "next/image";
import { Skeleton } from "@/components/ui/Skeleton ";
import Badge from "@/components/ui/Badge";
import {
  useAddresses,
  useOrders,
  useProfile,
  useProfileStats,
  useReviews,
} from "@/store/hooks/useProfileRTK";
import Button from "@/components/ui/Button";

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState("overview");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/auth");
    }
  }, [status]);

  const {
    profile,
    isLoading: profileLoading,
    refetch: refetchProfile,
  } = useProfile();
  const { stats, isLoading: statsLoading } = useProfileStats();
  const { orders, isLoading: ordersLoading } = useOrders(1, 5);
  const { addresses, isLoading: addressesLoading } = useAddresses();
  const { reviews, isLoading: reviewsLoading } = useReviews(1, 5);

  if (status === "loading" || profileLoading) {
    return <ProfileSkeleton />;
  }

  if (!session || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Profile Not Found</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to view your profile
          </p>
          <Button onClick={() => redirect("/auth/signin")}>Sign In</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 border-4 border-white/20">
                <Image
                  fill
                  src={profile.image || ""}
                  alt="Your Profile Picture"
                />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{profile.name || "User"}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{profile.email}</span>
                    {profile.emailVerified ? (
                      <CheckCircle className="w-4 h-4 text-green-300" />
                    ) : (
                      <XCircle className="w-4 h-4 text-yellow-300" />
                    )}
                  </div>
                  {profile.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      <span>{profile.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Joined {new Date(profile.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                onClick={() => setShowEditModal(true)}
                className="gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Profile
              </Button>
              <Button variant="secondary" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload Photo
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <StatCard
              title="Total Orders"
              value={stats?.totalOrders || 0}
              icon={<ShoppingBag className="w-5 h-5" />}
              color="blue"
            />
            <StatCard
              title="Total Spent"
              value={stats?.totalSpent || 0}
              icon={<CreditCard className="w-5 h-5" />}
              color="green"
            />
            <StatCard
              title="Avg. Rating"
              value={(stats?.averageRating || 0).toFixed(1)}
              icon={<Star className="w-5 h-5" />}
              color="yellow"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-8">
            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>👤</span>
              <span className="hidden sm:inline">Overview</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>🛍️</span>
              <span className="hidden sm:inline">Orders</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>📍</span>
              <span className="hidden sm:inline">Addresses</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>⭐</span>
              <span className="hidden sm:inline">Reviews</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>📊</span>
              <span className="hidden sm:inline">Analytics</span>
            </button>

            <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-md">
              <span>⚙️</span>
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>

          <div className="space-y-6">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Quick Actions</h3>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Recent Orders</h3>
            </div>

            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Recent Reviews</h3>
            </div>
          </div>

          <div className="hidden">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Order History</h3>
            </div>
          </div>

          <div className="hidden">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Address Manager</h3>
            </div>
          </div>

          <div className="hidden">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Reviews</h3>
            </div>
          </div>

          <div className="hidden">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Analytics Dashboard</h3>
            </div>
          </div>

          <div className="hidden">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Settings Panel</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditProfileModal
          profile={profile}
          onClose={() => setShowEditModal(false)}
          onSuccess={() => {
            refetchProfile();
            setShowEditModal(false);
          }}
        />
      )}
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon, color }: any) => {
  const colorClasses = {
    blue: "bg-blue-500/20 text-blue-200",
    green: "bg-green-500/20 text-green-200",
    yellow: "bg-yellow-500/20 text-yellow-200",
    purple: "bg-purple-500/20 text-purple-200",
  };

  return (
    <div className="bg-white/10 border-white/20 backdrop-blur-sm">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/80">{title}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
          <div
            className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}
          >
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

// Quick Actions Component
const QuickActions = () => {
  const actions = [
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      label: "Continue Shopping",
      color: "blue",
      href: "/products",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      label: "View Wishlist",
      color: "red",
      href: "/wishlist",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Add Address",
      color: "green",
      href: "#addresses",
    },
    {
      icon: <Bell className="w-5 h-5" />,
      label: "Notifications",
      color: "yellow",
      href: "#notifications",
    },
  ];

  return (
    <div>
      <div>
        <h3>Quick Actions</h3>
        <p className="text-sm text-gray-600">
          Quick access to frequently used features
        </p>
      </div>
      <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-24 flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform"
              onClick={() => (window.location.href = action.href)}
            >
              <div
                className={`p-3 rounded-full bg-${action.color}-100 text-${action.color}-600`}
              >
                {action.icon}
              </div>
              <span className="font-medium">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Recent Orders Component
const RecentOrders = ({ orders, loading }: any) => {
  if (loading) {
    return (
      <div>
        <div className="p-4">
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="p-4">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3>Recent Orders</h3>
            <p className="text-sm text-gray-600">
              Your latest purchase history
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (window.location.href = "#orders")}
          >
            View All
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      <div className="p-4">
        {orders.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBag className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-4">
              Start shopping to see your orders here
            </p>
            <Button>Start Shopping</Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.slice(0, 3).map((order: any) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Package className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">
                        Order #{order.id.slice(0, 8)}
                      </p>
                      <p className="text-sm text-gray-600">{order.createdAt}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{order.totalAmount}</p>
                  <Badge
                    className={`mt-2 ${
                      order.orderStatus === "DELIVERED"
                        ? "bg-green-100 text-green-800"
                        : order.orderStatus === "CANCELLED"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {order.orderStatus}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Recent Reviews Component
const RecentReviews = ({ reviews, loading }: any) => {
  if (loading) {
    return (
      <div>
        <div className="p-4">
          <Skeleton className="h-6 w-48" />
        </div>
        <div className="p-4">
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3>Recent Reviews</h3>
            <p className="text-sm text-gray-600">
              Your latest product feedback
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (window.location.href = "#reviews")}
          >
            View All
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      <div className="p-4">
        {reviews.length === 0 ? (
          <div className="text-center py-8">
            <Star className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No reviews yet</h3>
            <p className="text-gray-600">
              Share your thoughts on purchased products
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.slice(0, 2).map((review: any) => (
              <div key={review.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="font-medium">{review.product.name}</p>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {review.comment}
                    </p>
                  </div>
                  <Badge variant={review.approved ? "default" : "outline"}>
                    {review.approved ? "Approved" : "Pending"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Order History Component
const OrderHistory = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const { orders, pagination, isLoading } = useOrders(
    page,
    10,
    status || undefined,
  );

  return (
    <div>
      <div className="p-4">
        <h3>Order History</h3>
        <p className="text-sm text-gray-600">View and manage all your orders</p>
      </div>
      <div className="p-4">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input placeholder="Search orders..." className="pl-10" />
            </div>
          </div>
          <div className="w-full md:w-48">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PROCESSING">Processing</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No orders found</h3>
            <Button>Start Shopping</Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Order ID</th>
                  <th className="text-left py-3 px-4 font-medium">Date</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Items</th>
                  <th className="text-left py-3 px-4 font-medium">Total</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order: any) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">#{order.id.slice(0, 8)}</td>
                    <td className="py-3 px-4">{order.createdAt}</td>
                    <td className="py-3 px-4">
                      <Badge
                        className={
                          order.orderStatus === "DELIVERED"
                            ? "bg-green-100 text-green-800"
                            : order.orderStatus === "CANCELLED"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                        }
                      >
                        {order.orderStatus}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">{order.items.length} items</td>
                    <td className="py-3 px-4 font-medium">
                      {order.totalAmount}
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-between items-center mt-6 pt-6 border-t">
                <div className="text-sm text-gray-600">
                  Showing {(page - 1) * 10 + 1} to{" "}
                  {Math.min(page * 10, pagination.total)} of {pagination.total}{" "}
                  orders
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page + 1)}
                    disabled={!pagination.hasNextPage}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Address Manager Component
const AddressManager = ({ addresses, loading, showForm, setShowForm }: any) => {
  return (
    <div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3>My Addresses</h3>
            <p className="text-sm text-gray-600">
              Manage your shipping addresses
            </p>
          </div>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Add New Address
          </Button>
        </div>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        ) : addresses.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No addresses saved</h3>
            <p className="text-gray-600 mb-6">
              Add your first address for faster checkout
            </p>
            <Button onClick={() => setShowForm(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Address
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map((address: any) => (
              <div key={address.id} className="border relative">
                <div className="p-6">
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="mb-4">
                    <p className="font-semibold text-lg">{address.fullName}</p>
                    <p className="text-gray-600">{address.phone}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>{address.address}</p>
                    <p>
                      {address.area}, {address.district}
                    </p>
                    <p>{address.division}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t">
                    <p className="text-xs text-gray-500">
                      Added {address.createdAt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Address Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg">
              <div className="border-b px-6 py-4">
                <h2 className="text-lg font-semibold">Add New Address</h2>
              </div>

              <div className="p-6">
                <form className="space-y-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      placeholder="Enter full name"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="Enter phone number"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="division"
                      className="block text-sm font-medium mb-1"
                    >
                      Division
                    </label>
                    <input
                      type="text"
                      id="division"
                      placeholder="Enter division"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="district"
                      className="block text-sm font-medium mb-1"
                    >
                      District
                    </label>
                    <input
                      type="text"
                      id="district"
                      placeholder="Enter district"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="area"
                      className="block text-sm font-medium mb-1"
                    >
                      Area
                    </label>
                    <input
                      type="text"
                      id="area"
                      placeholder="Enter area"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block text-sm font-medium mb-1"
                    >
                      Full Address
                    </label>
                    <textarea
                      id="address"
                      rows={3}
                      placeholder="Enter complete address"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="flex-1 rounded-md bg-black px-4 py-2 text-white text-sm font-medium hover:bg-black/90"
                    >
                      Save Address
                    </button>

                    <button
                      type="button"
                      className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Reviews List Component
const ReviewsList = () => {
  const [page, setPage] = useState(1);
  const { reviews, pagination, isLoading } = useReviews(page, 10);

  return (
    <div>
      <div className="p-4">
        <h3>My Reviews</h3>
        <p>Manage your product reviews</p>
      </div>
      <div className="p-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12">
            <Star className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No reviews yet</h3>
            <p className="text-gray-600 mb-6">
              Share your thoughts on purchased products
            </p>
            <Button>Start Shopping</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review: any) => (
              <div key={review.id} className="border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <Image
                      fill
                      src={review.product.images[0]?.url || "/placeholder.jpg"}
                      alt={review.product.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-medium">{review.product.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600">
                          ({review.rating}/5)
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={review.approved ? "default" : "outline"}>
                    {review.approved ? "Approved" : "Pending"}
                  </Badge>
                </div>
                {review.comment && (
                  <p className="text-gray-600 mb-4">{review.comment}</p>
                )}
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Reviewed on {review.createdAt}</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600">
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="flex items-center px-4">
                  Page {page} of {pagination.totalPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage(page + 1)}
                  disabled={!pagination.hasNextPage}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Analytics Dashboard Component
const AnalyticsDashboard = ({ stats }: any) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 border-white/20 backdrop-blur-sm rounded-lg">
          <div className="p-6">
            <h3 className="font-medium">Spending Overview</h3>
            <p className="text-sm text-gray-600">
              Your monthly spending patterns
            </p>
          </div>
        </div>
        <div className="bg-white/10 border-white/20 backdrop-blur-sm rounded-lg">
          <div className="h-64 flex items-end gap-2">
            {[65, 45, 80, 60, 75, 90, 70, 85, 65, 80, 75, 95].map(
              (value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-600 rounded-t-lg"
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-xs text-gray-500 mt-2">
                    {
                      [
                        "J",
                        "F",
                        "M",
                        "A",
                        "M",
                        "J",
                        "J",
                        "A",
                        "S",
                        "O",
                        "N",
                        "D",
                      ][index]
                    }
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Order Value</p>
                <p className="text-2xl font-bold mt-2">
                  {(stats?.totalSpent || 0) / (stats?.totalOrders || 1)}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <ShoppingBag className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 border-white/20 backdrop-blur-sm rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Most Ordered Category</p>
                <p className="text-2xl font-bold mt-2">Electronics</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 border-white/20 backdrop-blur-sm rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Delivery Success Rate</p>
                <p className="text-2xl font-bold mt-2">98%</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Edit Profile Modal Component
const EditProfileModal = ({ profile, onClose, onSuccess }: any) => {
  const [formData, setFormData] = useState({
    name: profile.name || "",
    phone: profile.phone || "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="max-w-md w-full">
        <div>
          <div>Edit Profile</div>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                placeholder="Tell us about yourself..."
                rows={3}
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Changes
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Profile Skeleton Component
const ProfileSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <Skeleton className="w-20 h-20 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-64" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-10 w-24" />
          ))}
        </div>
        <div className="space-y-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
