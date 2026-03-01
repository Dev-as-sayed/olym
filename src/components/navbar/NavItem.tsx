"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useSelector } from "react-redux";
import { useSession, signOut } from "next-auth/react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  Sun,
  Moon,
  Package,
  Shield,
  Truck,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";
import clsx from "clsx";
import { RootState } from "@/store/store";
import {
  selectCartItemsCount,
  selectCartSubtotal,
  selectWishlistItemsCount,
} from "@/store/slices/cartSlice";
import Image from "next/image";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);

  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const { data: session, status } = useSession();

  console.log(session);

  // Redux selectors for cart and wishlist
  const cartItemsCount = useSelector(selectCartItemsCount);
  const cartSubtotal = useSelector(selectCartSubtotal);
  const wishlistItemsCount = useSelector(selectWishlistItemsCount);
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".user-dropdown")) {
        setShowUserDropdown(false);
      }
      if (!target.closest(".cart-dropdown")) {
        setShowCartDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trustBadges = [
    { icon: Shield, text: "Secure Payment", color: "text-primary-500" },
    { icon: Truck, text: "Free Shipping", color: "text-green-500" },
    { icon: Package, text: "Easy Returns", color: "text-blue-500" },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "New Arrivals", href: "/new", badge: "NEW" },
    { name: "Brands", href: "/brands" },
    { name: "Contact", href: "/contact" },
  ];

  // Handle logout
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
    setShowUserDropdown(false);
  };

  // Search functionality
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search logic
    console.log("Searching...");
  };

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={clsx(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-lg"
            : "bg-white dark:bg-neutral-900",
        )}
      >
        <div className="container mx-auto px-4">
          {/* Main Navigation Row */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-secondary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">O</span>
                </div>
                <span className="text-xl font-bold text-neutral-900 dark:text-white">
                  lym<span className="text-primary-500">.</span>
                </span>
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:block  max-w-2xl mx-8">
              <div className="hidden lg:flex items-center gap-6">
                {navLinks.map((link) => (
                  <div key={link.name} className="relative group">
                    <Link
                      href={link.href}
                      className={clsx(
                        "flex items-center gap-1 text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "text-secondary-600 dark:text-primary-400 border-b-2 border-secondary-500 pb-1"
                          : "text-neutral-700 dark:text-neutral-300 hover:text-primary-500",
                      )}
                    >
                      {link.name}
                      {link.badge === "sale" && (
                        <span className="ml-1 px-1.5 py-0.5 text-xs bg-sale text-white rounded-full">
                          SALE
                        </span>
                      )}
                      {link.badge === "new" && (
                        <span className="ml-1 px-1.5 py-0.5 text-xs bg-new text-white rounded-full">
                          NEW
                        </span>
                      )}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2 text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full"
              >
                <Heart className="w-5 h-5" />
                {wishlistItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {wishlistItemsCount > 9 ? "9+" : wishlistItemsCount}
                  </span>
                )}
              </Link>

              {/* Cart with Dropdown */}
              <div className="relative cart-dropdown">
                <button
                  onClick={() => setShowCartDropdown(!showCartDropdown)}
                  className="relative p-2 text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">
                      {cartItemsCount > 9 ? "9+" : cartItemsCount}
                    </span>
                  )}
                </button>

                {/* Cart Dropdown */}
                {showCartDropdown && (
                  <div className="absolute right-0 mt-2 w-96 bg-white dark:bg-neutral-900 rounded-lg shadow-xl border border-neutral-200 dark:border-neutral-700 z-50">
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Shopping Cart</h3>
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          {cartItemsCount} item{cartItemsCount !== 1 ? "s" : ""}
                        </span>
                      </div>

                      {cartItems.length === 0 ? (
                        <div className="text-center py-8">
                          <ShoppingCart className="w-12 h-12 mx-auto text-neutral-400 mb-4" />
                          <p className="text-neutral-600 dark:text-neutral-400">
                            Your cart is empty
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="max-h-64 overflow-y-auto space-y-3">
                            {cartItems.slice(0, 3).map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center gap-3 p-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded"
                              >
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={48}
                                  height={48}
                                  className="w-12 h-12 rounded object-cover"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-medium truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-neutral-500">
                                    {item.quantity} × $
                                    {item.discountedPrice || item.price}
                                  </p>
                                </div>
                                <p className="font-medium">
                                  $
                                  {(
                                    (item.discountedPrice || item.price) *
                                    item.quantity
                                  ).toFixed(2)}
                                </p>
                              </div>
                            ))}
                            {cartItems.length > 3 && (
                              <p className="text-center text-sm text-neutral-500">
                                + {cartItems.length - 3} more items
                              </p>
                            )}
                          </div>

                          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                            <div className="flex justify-between mb-4">
                              <span className="font-medium">Subtotal:</span>
                              <span className="font-bold">
                                ${cartSubtotal.toFixed(2)}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <Link
                                href="/cart"
                                className="flex-1 text-center py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                                onClick={() => setShowCartDropdown(false)}
                              >
                                View Cart
                              </Link>
                              <Link
                                href="/checkout"
                                className="flex-1 text-center py-2 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20"
                                onClick={() => setShowCartDropdown(false)}
                              >
                                Checkout
                              </Link>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Account with Dropdown */}
              <div className="relative user-dropdown">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="p-2 text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full"
                >
                  <User className="w-5 h-5" />
                </button>

                {/* User Dropdown */}
                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-neutral-900 rounded-lg shadow-xl border border-neutral-200 dark:border-neutral-700 z-50">
                    {status === "authenticated" && session?.user ? (
                      <>
                        <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                              <span className="font-bold text-primary-600 dark:text-primary-400">
                                {session.user.name?.[0]?.toUpperCase() || "U"}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">
                                {session.user.name || "User"}
                              </p>
                              <p className="text-sm text-neutral-500 truncate">
                                {session.user.email}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="p-2">
                          <Link
                            href="/profile"
                            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <User className="w-4 h-4" />
                            <span>My Profile</span>
                          </Link>
                          {session.user.role === "ADMIN" && (
                            <Link
                              href="/admin"
                              className="flex items-center gap-3 px-3 py-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Package className="w-4 h-4" />
                              <span>Administration</span>
                            </Link>
                          )}
                          <Link
                            href="/wishlist"
                            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <Heart className="w-4 h-4" />
                            <span>Wishlist</span>
                            {wishlistItemsCount > 0 && (
                              <span className="ml-auto text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                                {wishlistItemsCount}
                              </span>
                            )}
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2 rounded w-full text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 text-red-600"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Logout</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="p-4">
                        <p className="mb-4 text-center text-neutral-600 dark:text-neutral-400">
                          Sign in to access your account
                        </p>
                        <div className="space-y-2">
                          <Link
                            href="/auth"
                            className="block w-full text-center py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <LogIn className="w-4 h-4 inline mr-2" />
                            Sign In
                          </Link>
                          <Link
                            href="/auth"
                            className="block w-full text-center py-2 border border-primary-500 text-primary-500 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20"
                            onClick={() => setShowUserDropdown(false)}
                          >
                            <UserPlus className="w-4 h-4 inline mr-2" />
                            Create Account
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full"
                aria-label="Menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="search"
                    placeholder="Search..."
                    className="w-full px-4 py-2 pl-12 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                </div>
              </form>

              {/* Mobile Navigation Links */}
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={clsx(
                      "py-2 text-sm font-medium",
                      pathname === link.href
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-neutral-700 dark:text-neutral-300",
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="flex items-center justify-between">
                      {link.name}
                      {link.badge && (
                        <span
                          className={clsx(
                            "px-2 py-1 text-xs rounded-full",
                            link.badge === "SALE" && "bg-red-500 text-white",
                            link.badge === "NEW" && "bg-blue-500 text-white",
                          )}
                        >
                          {link.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}

                {/* Mobile Authentication Links */}
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  {status === "authenticated" ? (
                    <>
                      <Link
                        href="/profile"
                        className="flex items-center gap-2 py-2 text-neutral-700 dark:text-neutral-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        My Profile
                      </Link>
                      <Link
                        href="/orders"
                        className="flex items-center gap-2 py-2 text-neutral-700 dark:text-neutral-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Package className="w-4 h-4" />
                        My Orders
                      </Link>
                      <Link
                        href="/wishlist"
                        className="flex items-center gap-2 py-2 text-neutral-700 dark:text-neutral-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <Heart className="w-4 h-4" />
                        Wishlist
                        {wishlistItemsCount > 0 && (
                          <span className="ml-auto text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                            {wishlistItemsCount}
                          </span>
                        )}
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 py-2 text-red-600 w-full text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/auth/signin"
                        className="flex items-center gap-2 py-2 text-neutral-700 dark:text-neutral-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <LogIn className="w-4 h-4" />
                        Sign In
                      </Link>
                      <Link
                        href="/auth/signup"
                        className="flex items-center gap-2 py-2 text-neutral-700 dark:text-neutral-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <UserPlus className="w-4 h-4" />
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
