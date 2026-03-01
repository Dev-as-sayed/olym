"use client";

import { useState } from "react";
import { Loader2, Shield, Lock, Smartphone, Bell } from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { useChangePassword } from "@/store/hooks/useProfileRTK";

const SecuritySettings = () => {
  const { changePassword, isLoading } = useChangePassword();
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [settings, setSettings] = useState({
    twoFactorEnabled: false,
    emailNotifications: true,
    smsNotifications: false,
    loginAlerts: true,
  });

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      }).unwrap();

      alert("Password changed successfully");
      setShowPasswordForm(false);
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      alert("Failed to change password");
    }
  };

  return (
    <div className="space-y-6">
      {/* Change Password div */}
      <div>
        <div>
          <h2 className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Change Password
          </h2>
        </div>
        <div>
          {showPasswordForm ? (
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label htmlFor="currentPassword">Current Password</label>
                <input
                  id="currentPassword"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div>
                <label htmlFor="confirmPassword">Confirm New Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : null}
                  Update Password
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowPasswordForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600">
                Ensure your account is using a long, random password to stay
                secure.
              </p>
              <Button onClick={() => setShowPasswordForm(true)}>
                Change Password
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div>
        <div>
          <h2 className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Two-Factor Authentication
          </h2>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Enable 2FA</p>
              <p className="text-sm text-gray-600">
                Add an extra layer of security to your account
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div>
        <div>
          <h2 className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notification Preferences
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-gray-600">
                Receive order updates via email
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">SMS Notifications</p>
              <p className="text-sm text-gray-600">Get order alerts via SMS</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Login Alerts</p>
              <p className="text-sm text-gray-600">
                Get notified of new logins
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Session Management */}
      <div>
        <div>
          <h2 className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Active Sessions
          </h2>
        </div>
        <div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Chrome on Windows</p>
                <p className="text-sm text-gray-600">
                  Last active: 2 hours ago • New York, USA
                </p>
              </div>
              <Badge variant="default">Current</Badge>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Safari on iPhone</p>
                <p className="text-sm text-gray-600">
                  Last active: 2 days ago • Dhaka, Bangladesh
                </p>
              </div>
              <Button variant="outline" size="sm">
                Revoke
              </Button>
            </div>
          </div>

          <div className="mt-6">
            <Button variant="outline" className="w-full">
              Logout from all devices
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
