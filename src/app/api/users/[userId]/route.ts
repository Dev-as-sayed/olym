import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthSession } from "@/lib/auth";

interface Params {
  params: Promise<{
    userId: string;
  }>;
}

/* ===========================
   GET USER (ADMIN or SELF)
=========================== */
export async function GET(req: Request, { params }: Params) {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { userId } = await params;

  const isAdmin = session.user.role === "ADMIN";
  const isSelf = session.user.id === userId;

  if (!isAdmin && !isSelf) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
    },
  });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json(user);
}

/* ===========================
   UPDATE USER (SELF / ADMIN)
=========================== */
export async function PATCH(req: Request, { params }: Params) {
  const session = await getAuthSession();

  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const { userId } = await params;

  const isAdmin = session.user.role === "ADMIN";
  const isSelf = session.user.id === userId;

  if (!isAdmin && !isSelf) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      name: body.name,
      phone: body.phone,
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
    },
  });

  return NextResponse.json(updatedUser);
}

/* ===========================
   DELETE USER (ADMIN ONLY)
=========================== */
export async function DELETE(req: Request, { params }: Params) {
  const session = await getAuthSession();

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const { userId } = await params;
  await prisma.user.delete({
    where: { id: userId },
  });

  return NextResponse.json({ message: "User deleted successfully" });
}
