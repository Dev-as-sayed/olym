// components/profile/ProfileHeader.tsx
"use client";

import {
  Edit,
  Upload,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

interface ProfileHeaderProps {
  profile: any;
  stats: any;
  onEdit: () => void;
}

const ProfileHeader = ({ profile, stats, onEdit }: ProfileHeaderProps) => {
  return (
    <div className="border-0 shadow-lg">
      <div className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
              {profile.image ? (
                <Image
                  src={profile.image}
                  alt={profile.name || "User"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">
                    {profile.name?.[0]?.toUpperCase() || "U"}
                  </span>
                </div>
              )}
            </div>
            <Badge
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
              variant={profile.role === "ADMIN" ? "default" : "secondary"}
            >
              {profile.role}
            </Badge>
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {profile.name || "User"}
                </h1>
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{profile.email}</span>
                    {profile.emailVerified ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                  {profile.phone && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{profile.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {/* <span>Joined {formatDate(profile.createdAt)}</span> */}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={onEdit} variant="outline" className="gap-2">
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Photo
                </Button>
              </div>
            </div>

            {/* Stats Row */}
            {stats && (
              <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t">
                <StatItem
                  label="Total Orders"
                  value={stats.totalOrders}
                  color="blue"
                />
                <StatItem
                  label="Total Spent"
                  value={`$${stats.totalSpent.toFixed(2)}`}
                  color="green"
                />
                <StatItem
                  label="Avg. Rating"
                  value={stats.averageRating.toFixed(1)}
                  color="yellow"
                />
                <StatItem
                  label="Completed"
                  value={stats.completedOrders}
                  color="purple"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value, color }: any) => {
  const colorClasses = {
    blue: "text-blue-600",
    green: "text-green-600",
    yellow: "text-yellow-600",
    purple: "text-purple-600",
  };

  return (
    <div className="text-center">
      <div
        className={`text-2xl font-bold ${colorClasses[color as keyof typeof colorClasses]}`}
      >
        {value}
      </div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
};

export default ProfileHeader;
