import { PrismaClient } from '.prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'

// Prisma 7 requires a driver adapter for SQLite
function createPrismaClient() {
  const dbUrl = process.env.DATABASE_URL ?? 'file:./prisma/dev.db'
  // Strip the "file:" prefix — better-sqlite3 expects a file path
  const filePath = dbUrl.replace(/^file:/, '')
  const adapter = new PrismaBetterSqlite3({ url: filePath })
  return new PrismaClient({ adapter })
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
