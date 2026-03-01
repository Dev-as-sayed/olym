import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ reviewId: string }> },
) {
  try {
    const session = await getAuthSession();

    const { reviewId } = await params;

    const { approved = true } = await req.json();

    const review = await prisma.review.update({
      where: { id: reviewId },
      data: { approved },
    });

    return NextResponse.json({
      success: true,
      message: approved ? "Review approved" : "Review rejected",
      review,
    });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Failed to update review status" },
      { status: 500 },
    );
  }
}
