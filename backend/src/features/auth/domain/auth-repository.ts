export type AuthUser = { id: string; email: string; passwordHash: string };

export interface AuthRepository {
  findUserByEmail(email: string): Promise<AuthUser | null>;
  createUser(email: string, passwordHash: string): Promise<AuthUser>;
  createSession(id: string, userId: string, expiresAt: Date): Promise<void>;
  findSession(id: string): Promise<{ user: { id: string; email: string }; expiresAt: Date } | null>;
  deleteSession(id: string): Promise<void>;
}
