export type AuthUser = { id: string; username: string; email: string; passwordHash: string };

export interface AuthRepository {
  findUserByEmail(email: string): Promise<AuthUser | null>;
  findUserByUsername(username: string): Promise<AuthUser | null>;
  createUser(username: string, email: string, passwordHash: string): Promise<AuthUser>;
  createSession(id: string, userId: string, expiresAt: Date): Promise<void>;
  findSession(id: string): Promise<{ user: { id: string; username: string }; expiresAt: Date } | null>;
  deleteSession(id: string): Promise<void>;
}
