import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  try {
    await getAuthSession();

    const { deliveryId, status } = await req.json();

    const delivery = await prisma.delivery.update({
      where: { id: deliveryId },
      data: { status },
    });

    return NextResponse.json({ success: true, delivery });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Update failed" },
      { status: 500 },
    );
  }
}
