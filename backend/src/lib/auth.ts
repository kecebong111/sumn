import { createAuthService } from "@/features/auth/application/auth-service";
import { PrismaAuthRepository } from "@/features/auth/infrastructure/prisma-auth-repository";
import { prisma } from "@/lib/prisma";

export const authService = prisma
  ? createAuthService(new PrismaAuthRepository(prisma))
  : null;
