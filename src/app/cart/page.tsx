"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  removeFromCart,
  updateCartQuantity,
  clearCart,
  addToWishlist,
  selectCartItemsCount,
} from "@/store/slices/cartSlice";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.cartItems);
  const cartCount = useAppSelector(selectCartItemsCount);

  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  // Handle quantity updates with validation
  const handleQuantityUpdate = (itemId: string, newQuantity: number) => {
    const item = cartItems.find((item) => item.id === itemId);
    if (item && newQuantity >= 1 && newQuantity <= item.maxStock) {
      dispatch(
        updateCartQuantity({
          productId: item.productId,
          quantity: newQuantity,
          size: item.size,
          color: item.color,
        }),
      );
    }
  };

  // Move item to wishlist
  const handleMoveToWishlist = (item: any) => {
    dispatch(
      addToWishlist({
        id: item.id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        discountedPrice: item.discountedPrice,
        image: item.image,
        inStock: true,
        stockCount: item.maxStock,
        category: item.category,
        brand: item.brand,
        addedAt: new Date().toISOString(),
      }),
    );
    dispatch(removeFromCart(item.id));
  };

  // Toggle item selection
  const toggleItemSelection = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const router = useRouter();
  const handleInquiry = () => {
    router.push("/inquiry");
  };

  // Calculate selected items total

  if (cartCount === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag className="w-12 h-12 text-gray-400" />}
        title="Your cart is empty"
        description="Add items to your cart and they will appear here."
        action={
          <Link href="/products">
            <Button variant="secondary" size="lg">
              Continue Shopping
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Cart Items */}
          <div className="lg:w-2/3">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Shopping Cart
                </h1>
                <p className="text-gray-600 mt-2">
                  {cartCount} item{cartCount !== 1 ? "s" : ""} in your cart
                </p>
              </div>

              <Button
                onClick={() => {
                  if (
                    confirm("Are you sure you want to clear your entire cart?")
                  ) {
                    dispatch(clearCart());
                  }
                }}
                variant="ghost"
                className="flex text-red-600 hover:text-red-700"
              >
                <span>
                  <Trash2 size={16} />
                </span>
                Clear Cart
              </Button>
            </div>

            {/* Cart Items */}
            <div className="space-y-4">
              {cartItems.map((item) => {
                const itemTotal =
                  (item.discountedPrice || item.price) * item.quantity;
                const isSelected = selectedItems.has(item.id);

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl border-2 ${
                      isSelected ? "border-black" : "border-gray-200"
                    } p-4 hover:shadow-lg transition-all duration-300`}
                  >
                    <div className="flex flex-col md:flex-row gap-4">
                      {/* Selection Checkbox */}
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleItemSelection(item.id)}
                          className="mt-1 w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                        />
                      </div>

                      {/* Product Image */}
                      <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover rounded-lg"
                          sizes="(max-width: 768px) 100px, 128px"
                        />

                        {/* Stock Indicator */}
                        {item.quantity >= item.maxStock && (
                          <div className="absolute top-2 left-2">
                            <Badge size="sm">Max</Badge>
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start justify-between">
                          <div className="flex-1">
                            {/* Product Info */}
                            <div className="mb-2">
                              <Link
                                href={`/products/${item.productId}`}
                                className="font-semibold text-gray-900 hover:text-black text-lg line-clamp-1"
                              >
                                {item.name}
                              </Link>
                              {(item.brand || item.category) && (
                                <p className="text-sm text-gray-500 mt-1">
                                  {item.brand && <span>{item.brand}</span>}
                                  {item.brand && item.category && (
                                    <span> • </span>
                                  )}
                                  {item.category && (
                                    <span>{item.category}</span>
                                  )}
                                </p>
                              )}
                            </div>

                            {/* Variants */}
                            <div className="flex flex-wrap gap-2 mb-3">
                              {item.size && (
                                <Badge variant="outline" size="sm">
                                  Size: {item.size}
                                </Badge>
                              )}
                              {item.color && (
                                <Badge variant="outline" size="sm">
                                  Color: {item.color}
                                </Badge>
                              )}
                              {item.sku && (
                                <Badge variant="outline" size="sm">
                                  SKU: {item.sku}
                                </Badge>
                              )}
                            </div>

                            {/* Price */}
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-bold text-gray-900">
                                $
                                {(item.discountedPrice || item.price).toFixed(
                                  2,
                                )}
                              </span>
                              {item.discountedPrice && (
                                <>
                                  <span className="text-sm text-gray-500 line-through">
                                    ${item.price.toFixed(2)}
                                  </span>
                                  <Badge size="sm">
                                    Save $
                                    {(
                                      (item.price - item.discountedPrice) *
                                      item.quantity
                                    ).toFixed(2)}
                                  </Badge>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex flex-col items-end gap-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  handleQuantityUpdate(
                                    item.id,
                                    item.quantity - 1,
                                  )
                                }
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                              >
                                <Minus size={16} />
                              </button>

                              <span className="w-12 text-center font-medium">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  handleQuantityUpdate(
                                    item.id,
                                    item.quantity + 1,
                                  )
                                }
                                disabled={item.quantity >= item.maxStock}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                              >
                                <Plus size={16} />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="text-sm text-gray-500">Total</p>
                              <p className="text-lg font-bold text-gray-900">
                                ${itemTotal.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-3">
                            <Button
                              onClick={() => handleMoveToWishlist(item)}
                              variant="ghost"
                              size="sm"
                            >
                              Save for later
                            </Button>

                            <Button
                              onClick={() => {
                                if (
                                  confirm(
                                    "Are you sure you want to remove this item?",
                                  )
                                ) {
                                  dispatch(removeFromCart(item.id));
                                }
                              }}
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              Remove
                            </Button>
                          </div>

                          <div className="text-sm text-gray-500">
                            {item.maxStock - item.quantity > 0 ? (
                              <span>
                                {item.maxStock - item.quantity} left in stock
                              </span>
                            ) : (
                              <span className="text-amber-600">
                                Limited stock
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Continue Shopping */}
            <div className="mt-8">
              <Link href="/products">
                <Button>Continue Shopping</Button>
              </Link>
            </div>
            <div className="mt-8 flex justify-between">
              <Link href="/products">
                <Button variant="secondary">Continue Shopping</Button>
              </Link>

              <Button
                onClick={handleInquiry}
                size="lg"
                className="bg-black text-white hover:bg-gray-800"
              >
                Send Inquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
