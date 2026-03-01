import jwt from "jsonwebtoken";
import { Role } from "@/generated/prisma/enums";
import { getServerSession, NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
export interface JwtPayload {
  userId: string;
  role: Role;
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/",
  },

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email / Phone", type: "text" },
        password: { label: "Password", type: "password" },
        otp: { label: "OTP", type: "text" },
      },

      async authorize(credentials) {
        if (!credentials) return null;

        const { identifier, password, otp } = credentials;

        /* ===============================
           OTP LOGIN (PHONE)
        ================================ */
        if (otp && identifier) {
          const user = await prisma.user.findUnique({
            where: { phone: identifier },
          });

          if (!user) throw new Error("User not found");

          const record = await prisma.phoneOTP.findFirst({
            where: {
              phone: identifier,
              used: false,
              expiresAt: { gt: new Date() },
            },
            orderBy: { createdAt: "desc" },
          });

          if (!record) throw new Error("OTP expired");

          const valid = await bcrypt.compare(otp, record.otpHash);
          if (!valid) throw new Error("Invalid OTP");

          await prisma.phoneOTP.update({
            where: { id: record.id },
            data: { used: true },
          });

          return {
            id: user.id,
            name: user.name,
            role: user.role,
          };
        }

        /* ===============================
           PASSWORD LOGIN
        ================================ */
        if (!password) throw new Error("Password required");

        const user = await prisma.user.findFirst({
          where: {
            OR: [{ email: identifier }, { phone: identifier }],
          },
        });

        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) throw new Error("Invalid credentials");

        return {
          id: user.id,
          name: user.name,
          role: user.role,
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account && account.provider !== "credentials") {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
        });

        if (existingUser) {
          user.id = existingUser.id;
        }
      }

      console.log(user);

      if (account?.provider === "google" || account?.provider === "facebook") {
        await prisma.user.update({
          where: { email: user.email! },
          data: { emailVerified: new Date() },
        });
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
const JWT_SECRET = process.env.JWT_SECRET!;

export const hashPassword = (password: string) => bcrypt.hash(password, 10);

export const comparePassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

export const signToken = (payload: JwtPayload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });

export const verifyToken = (token: string) =>
  jwt.verify(token, JWT_SECRET) as JwtPayload;

export async function getAuthSession() {
  return getServerSession(authOptions);
}
