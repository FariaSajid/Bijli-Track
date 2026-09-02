// ============================================================================
// Client-side password hashing using the browser's built-in Web Crypto API.
//
// IMPORTANT HONESTY NOTE (read this before relying on it for anything real):
// This app has NO backend and NO server — everything lives in the browser's
// localStorage. Hashing the password means the *plaintext* password is never
// sitting in localStorage in readable form, which is better than nothing.
// But since there's no server to verify against, anyone with access to this
// browser's DevTools could still technically clear/bypass a profile's data.
// This is "soft" privacy (stops casual snooping), not real security. Don't
// reuse an important password here.
// ============================================================================

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  const computed = await hashPassword(password);
  return computed === hash;
}
