import type { Role } from "@prisma/client"
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export type AdminUser = {
  id: string
  email: string
  name: string | null
  role: Role
}

export async function authenticateAdminCredentials(credentials?: { email?: string; password?: string }) {
  if (!credentials?.email || !credentials?.password) {
    return null
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: credentials.email }
    })

    if (user) {
      const passwordMatch = await bcrypt.compare(credentials.password, user.password)
      if (!passwordMatch) return null
      return {
        id: user.id,
        email: user.email,
        name: user.name || null,
        role: user.role
      }
    }
  } catch (error) {
    console.error("DB auth failed, falling back to env admin:", error)
  }

  const envUser = process.env.ADMIN_USER
  const envPass = process.env.ADMIN_PASS
  if (envUser && envPass && credentials.email === envUser && credentials.password === envPass) {
    return {
      id: "env-admin",
      email: envUser,
      name: "Admin",
      role: "ADMIN" as Role
    }
  }

  return null
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        return authenticateAdminCredentials(credentials)
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60 // 24 hours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as any
        session.user.id = token.id as string
        session.user.email = token.email || session.user.email
      }
      return session
    }
  },

  pages: {
    signIn: "/login",
    error: "/login"
  }
}



