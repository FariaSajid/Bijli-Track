// ============================================================================
// Thin, safe wrapper around the browser's Notification API. Falls back
// gracefully (no-op) on browsers/contexts where it isn't available.
// ============================================================================

export function isNotificationSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationSupported()) return false;
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const result = await Notification.requestPermission();
  return result === "granted";
}

export function sendSystemNotification(title: string, body: string) {
  if (!isNotificationSupported()) return;
  if (Notification.permission !== "granted") return;
  try {
    new Notification(title, { body, icon: "/favicon-192.png" });
  } catch {
    // Some contexts (e.g. iOS Safari) throw even when permission is granted.
    // Failing silently here is fine — the in-app toast still shows.
  }
}
