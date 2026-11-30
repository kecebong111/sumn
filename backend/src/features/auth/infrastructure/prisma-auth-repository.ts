import type { PrismaClient } from "@repo/database/client";
import type { AuthRepository } from "../domain/auth-repository";

export class PrismaAuthRepository implements AuthRepository {
  constructor(private readonly prisma: PrismaClient) {}

  findUserByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findUserByUsername(username: string) {
    return this.prisma.user.findUnique({ where: { username } });
  }

  createUser(username: string, email: string, passwordHash: string) {
    return this.prisma.user.create({ data: { username, email, passwordHash } });
  }

  async createSession(id: string, userId: string, expiresAt: Date) {
    await this.prisma.session.create({ data: { id, userId, expiresAt } });
  }

  findSession(id: string) {
    return this.prisma.session.findUnique({
      where: { id },
      select: { expiresAt: true, user: { select: { id: true, username: true } } },
    });
  }

  async deleteSession(id: string) {
    await this.prisma.session.deleteMany({ where: { id } });
  }
}
