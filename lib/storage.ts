import type { UserProfile } from "./types";

// ============================================================================
// localStorage-backed "database". Everything is scoped under one key holding
// a dictionary of profiles keyed by consumer number, plus a separate key
// tracking which profile is currently "logged in" on this browser.
// ============================================================================

const PROFILES_KEY = "bijlitrack_profiles";
const ACTIVE_KEY = "bijlitrack_active_consumer";

function isBrowser() {
  return typeof window !== "undefined";
}

function readAllProfiles(): Record<string, UserProfile> {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, UserProfile>) : {};
  } catch {
    return {};
  }
}

function writeAllProfiles(profiles: Record<string, UserProfile>) {
  if (!isBrowser()) return;
  window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function getProfile(consumerNumber: string): UserProfile | null {
  const profiles = readAllProfiles();
  return profiles[consumerNumber] ?? null;
}

export function saveProfile(profile: UserProfile) {
  const profiles = readAllProfiles();
  profiles[profile.consumerNumber] = profile;
  writeAllProfiles(profiles);
}

export function deleteProfile(consumerNumber: string) {
  const profiles = readAllProfiles();
  delete profiles[consumerNumber];
  writeAllProfiles(profiles);
}

export function getActiveConsumerNumber(): string | null {
  if (!isBrowser()) return null;
  return window.localStorage.getItem(ACTIVE_KEY);
}

export function setActiveConsumerNumber(consumerNumber: string | null) {
  if (!isBrowser()) return;
  if (consumerNumber) {
    window.localStorage.setItem(ACTIVE_KEY, consumerNumber);
  } else {
    window.localStorage.removeItem(ACTIVE_KEY);
  }
}

export function createEmptyProfile(
  consumerNumber: string,
  name: string,
  passwordHash: string | null
): UserProfile {
  return {
    consumerNumber,
    name,
    passwordHash,
    createdAt: new Date().toISOString(),
    billingCycleStartDay: 1,
    baseline: null,
    readings: [],
    loadSheddingSlots: [],
    notificationsEnabled: false,
    notifyBeforeUnits: 20,
  };
}
