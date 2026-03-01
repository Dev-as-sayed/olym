import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";
import { OrderStatus, PaymentStatus } from "@/generated/prisma/enums";
import { PaymentMethod } from "@/types/order";
import { PaymentService } from "@/lib/payments/service";

/**
 * USER → Get own orders
 * ADMIN → Get all orders
 */
export async function GET() {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const isAdmin = session.user.role === "ADMIN";

  const orders = await prisma.order.findMany({
    where: isAdmin ? {} : { userId: session.user.id },
    include: {
      items: {
        include: {
          product: { select: { name: true, slug: true } },
        },
      },
      address: true,
      payment: true,
      delivery: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}

/**
 * USER → Create order (with payment)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getAuthSession();

    console.log("log from createing order api endpoints:", session);

    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const {
      addressId,
      items,
      paymentMethod,
      deliveryFee = 60,
      senderPhone, // For mobile payments
    } = await req.json();

    // Validation
    if (!addressId || !items?.length || !paymentMethod) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check address belongs to user
    const address = await prisma.address.findFirst({
      where: {
        id: addressId,
        userId: session.user.id,
      },
    });

    if (!address) {
      return NextResponse.json({ message: "Invalid address" }, { status: 400 });
    }

    // Fetch products
    const productIds = items.map((item: any) => item.productId);

    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
        status: "ACTIVE",
      },
    });

    if (products.length !== items.length) {
      return NextResponse.json(
        { message: "Some products are unavailable" },
        { status: 400 },
      );
    }

    // Calculate totals and validate stock
    let subtotal = 0;
    const orderItemsData: any[] = [];

    for (const item of items) {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        return NextResponse.json(
          { message: `Product ${item.productId} not found` },
          { status: 400 },
        );
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { message: `Insufficient stock for ${product.name}` },
          { status: 400 },
        );
      }

      const finalPrice = product.price - (product.discount || 0);
      const itemTotal = finalPrice * item.quantity;
      subtotal += itemTotal;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: finalPrice,
      });
    }

    const totalAmount = subtotal + deliveryFee;

    // Create order with transaction
    const order = await prisma.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          addressId,
          totalAmount: subtotal,
          deliveryFee,
          paymentMethod: paymentMethod as PaymentMethod,
          paymentStatus:
            paymentMethod === "COD"
              ? PaymentStatus.PENDING
              : PaymentStatus.PENDING,
          orderStatus:
            paymentMethod === "COD"
              ? OrderStatus.CONFIRMED
              : OrderStatus.PENDING,
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: true,
        },
      });

      // Reduce stock
      for (const item of orderItemsData) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: { decrement: item.quantity },
          },
        });
      }

      // Create payment record
      const payment = await tx.payment.create({
        data: {
          orderId: newOrder.id,
          userId: session.user.id,
          provider: paymentMethod as PaymentMethod,
          amount: totalAmount,
          status:
            paymentMethod === "COD"
              ? PaymentStatus.PENDING
              : PaymentStatus.PENDING,
          senderPhone: paymentMethod !== "COD" ? senderPhone : null,
          reference: `INV-${newOrder.id.slice(0, 8)}`,
        },
      });

      // For COD, create delivery immediately
      if (paymentMethod === "COD") {
        await tx.delivery.create({
          data: {
            orderId: newOrder.id,
            partner: "STEADFAST",
            status: "PENDING",
            estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
          },
        });
      }

      return {
        order: newOrder,
        payment,
      };
    });

    // If not COD, initiate payment based on payment method
    const paymentInitiation = null;
    // if (paymentMethod !== "COD") {
    //   try {
    //     // Check which payment methods are available in your PaymentService
    //     if (
    //       paymentMethod === "BKASH" ||
    //       paymentMethod === "NAGAD" ||
    //       paymentMethod === "ROCKET"
    //     ) {
    //       // For mobile payments
    //       paymentInitiation = await PaymentService.createMobilePayment({
    //         orderId: order.order.id,
    //         amount: totalAmount,
    //         phoneNumber: senderPhone!,
    //         method: paymentMethod,
    //       });
    //     } else if (paymentMethod === "SSLCOMMERZ") {
    //       // For SSLCommerz
    //       paymentInitiation = await PaymentService.createSSLCommerzPayment({
    //         orderId: order.order.id,
    //         amount: totalAmount,
    //         customerName: session.user.name || "Customer",
    //         customerEmail: session.user.email || "",
    //         customerPhone: senderPhone || "",
    //       });
    //     } else {
    //       // Generic payment initiation
    //       paymentInitiation = await PaymentService.createPayment({
    //         orderId: order.order.id,
    //         amount: totalAmount,
    //         method: paymentMethod,
    //         metadata: {
    //           userId: session.user.id,
    //           senderPhone: senderPhone,
    //         },
    //       });
    //     }

    //     // Update payment with provider's payment ID
    //     if (paymentInitiation && paymentInitiation.transactionId) {
    //       await prisma.payment.update({
    //         where: { orderId: order.order.id },
    //         data: {
    //           transactionId: paymentInitiation.transactionId,
    //         },
    //       });
    //     }
    //   } catch (paymentError) {
    //     console.error("Payment initiation failed:", paymentError);
    //     // Don't fail the order - user can retry payment
    //   }
    // }

    return NextResponse.json(
      {
        success: true,
        order: order.order,
        payment: order.payment,
        paymentInitiation,
        message:
          paymentMethod === "COD"
            ? "Order placed successfully. Pay on delivery."
            : "Order created. Please complete payment.",
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("CREATE ORDER ERROR:", error);

    return NextResponse.json(
      {
        message: error.message || "Order creation failed",
        error:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 },
    );
  }
}
