import { PrismaClient } from "@prisma/client";

// Em dev, o Next.js recarrega módulos a cada mudança de arquivo (hot reload).
// Sem esse cache global, isso criaria uma nova conexão com o banco a cada
// salvamento, até esgotar o limite de conexões do Postgres.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}