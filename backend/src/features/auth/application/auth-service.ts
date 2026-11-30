import { hash, verify } from "@node-rs/argon2";
import { randomBytes, createHash } from "node:crypto";
import type { AuthRepository } from "../domain/auth-repository";

const SESSION_MAX_AGE = 60 * 60 * 24 * 14;

function sessionId(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function validateCredentials(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 320) {
    throw new Error("Enter a valid email address.");
  }
  if (password.length < 8 || password.length > 128) {
    throw new Error("Password must be between 8 and 128 characters.");
  }
  return normalizedEmail;
}

function validateUsername(username: string) {
  const normalizedUsername = username.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,30}$/.test(normalizedUsername)) {
    throw new Error("Username must be 3–30 characters using letters, numbers, or underscores.");
  }
  return normalizedUsername;
}

export function createAuthService(repository: AuthRepository) {
  async function issueSession(userId: string) {
    const token = randomBytes(32).toString("base64url");
    const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);
    await repository.createSession(sessionId(token), userId, expiresAt);
    return { token, expiresAt };
  }

  return {
    async register(username: string, email: string, password: string) {
      const normalizedUsername = validateUsername(username);
      const normalizedEmail = validateCredentials(email, password);
      if (await repository.findUserByEmail(normalizedEmail)) throw new Error("An account with this email already exists.");
      if (await repository.findUserByUsername(normalizedUsername)) throw new Error("That username is already taken.");
      const user = await repository.createUser(normalizedUsername, normalizedEmail, await hash(password));
      return { user: { id: user.id, username: user.username }, session: await issueSession(user.id) };
    },
    async login(email: string, password: string) {
      if (typeof password !== "string" || password.length < 1 || password.length > 128) {
        throw new Error("Email or password is incorrect.");
      }
      const normalizedEmail = email.trim().toLowerCase();
      const user = await repository.findUserByEmail(normalizedEmail);
      if (!user || !(await verify(user.passwordHash, password))) throw new Error("Email or password is incorrect.");
      return { user: { id: user.id, username: user.username }, session: await issueSession(user.id) };
    },
    async getSession(token: string) {
      const session = await repository.findSession(sessionId(token));
      if (!session) return null;
      if (session.expiresAt <= new Date()) {
        await repository.deleteSession(sessionId(token));
        return null;
      }
      return session.user;
    },
    async logout(token: string) {
      await repository.deleteSession(sessionId(token));
    },
    sessionMaxAge: SESSION_MAX_AGE,
  };
}
