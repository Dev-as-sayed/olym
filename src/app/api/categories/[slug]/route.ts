import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

/**
 * ADMIN — Update category
 */
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    await requireAdmin();

    const { slug } = await params;

    const body = await req.json();

    const category = await prisma.category.findUnique({
      where: { slug },
    });

    if (!category) {
      return NextResponse.json(
        { message: "Category not found" },
        { status: 404 },
      );
    }

    const updated = await prisma.category.update({
      where: { slug },
      data: body,
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}

/**
 * ADMIN — Delete category
 */
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    await requireAdmin();

    const { slug } = await params;

    await prisma.category.delete({
      where: { slug },
    });

    return NextResponse.json({ message: "Category deleted successfully" });
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}
