import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const orders = await prisma.order.findMany({
      where: status ? { orderStatus: status as any } : {},
      include: {
        user: true,
        items: { include: { product: true } },
        payment: true,
        delivery: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}
