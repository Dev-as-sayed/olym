import { getAuthSession } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getAuthSession();

  if (!session || session.user.role !== "ADMIN") {
    throw new Error("FORBIDDEN");
  }

  return session;
}
