import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

let prisma: PrismaClient

const prismaClientSingletonGenerator = () => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })
}

if (process.env.NODE_ENV === 'production') {
  prisma = prismaClientSingletonGenerator()
} else {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = prismaClientSingletonGenerator()
  }
  prisma = globalForPrisma.prisma
}

export { prisma }
