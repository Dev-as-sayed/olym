import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin";

/**
 * PUBLIC — Get all categories
 */
export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return NextResponse.json(categories);
}

/**
 * ADMIN — Create category
 */
export async function POST(req: Request) {
  try {
    await requireAdmin();

    const { name, slug } = await req.json();

    if (!name || !slug) {
      return NextResponse.json(
        { message: "Name and slug are required" },
        { status: 400 }
      );
    }

    const exists = await prisma.category.findUnique({
      where: { slug },
    });

    if (exists) {
      return NextResponse.json(
        { message: "Category already exists" },
        { status: 409 }
      );
    }

    const category = await prisma.category.create({
      data: { name, slug },
    });

    return NextResponse.json(category, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
}
