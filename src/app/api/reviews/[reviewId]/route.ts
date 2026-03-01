import { getAuthSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ reviewId: string }> },
) {
  try {
    const session = await getAuthSession();

    const { reviewId } = await params;

    await prisma.review.delete({
      where: { id: reviewId },
    });

    return NextResponse.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || "Failed to delete review" },
      { status: 500 },
    );
  }
}
