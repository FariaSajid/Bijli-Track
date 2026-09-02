// ============================================================================
// Core data types shared across the app.
// ============================================================================

export interface MeterReading {
  date: string; // ISO date string, e.g. "2026-03-14"
  value: number; // meter reading in units (kWh) at that point in time
}

export interface LoadSheddingSlot {
  id: string;
  day: number; // 0 = Sunday ... 6 = Saturday
  startTime: string; // "HH:MM", 24-hour
  endTime: string; // "HH:MM", 24-hour
  label?: string; // optional note, e.g. "Feeder A"
}

export interface UserProfile {
  consumerNumber: string;
  name: string;
  passwordHash: string | null; // SHA-256 hex digest, or null if no password set
  createdAt: string; // ISO datetime
  billingCycleStartDay: number; // 1-28, day of month the billing cycle resets
  baseline: MeterReading | null; // reading at the start of the current cycle
  readings: MeterReading[]; // full history of logged readings (newest last)
  loadSheddingSlots: LoadSheddingSlot[];
  notificationsEnabled: boolean;
  notifyBeforeUnits: number; // notify when within this many units of the 200 threshold
}

export interface TariffSlab {
  minUnits: number;
  maxUnits: number; // use Infinity for the top slab
  ratePerUnit: number; // PKR per unit
  label: string;
}

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}
