import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  console.log("Register API called");
  const { name, email, phone, password } = await req.json();

  console.log(name, email, phone, password);

  if (!password || (!email && !phone)) {
    return NextResponse.json({ message: "Invalid data" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      password: hashedPassword,
    },
  });

  return NextResponse.json({ success: true, userId: user.id });
}
