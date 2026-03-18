import type { SafeUser } from "./auth.types.js";

interface UserWithPasswordHash extends SafeUser {
  passwordHash: string;
}

export function toSafeUser(user: UserWithPasswordHash): SafeUser {
  const { passwordHash: _passwordHash, ...safeUser } = user;
  return safeUser;
}
