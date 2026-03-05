import {  NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ message: "User ID required" }, { status: 400 });
  }

  const inquiries = await prisma.inquiry.findMany({
    where: { userId },
    include: {
      product: {
        include: { images: true },
      },
      address: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(inquiries);
}