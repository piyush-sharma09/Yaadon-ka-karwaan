import { PresenceInfo } from '../types';

/**
 * Yaadon Ka Karwaan — Realistic Simulated Community Listening (IST)
 * 
 * Rules & Specifications:
 * - Same simulated value for every user at the same IST time.
 * - No localStorage, cookies, API, backend, or database.
 * - Counter is based only on Asia/Kolkata (IST) current time.
 * - Minimum value: 10
 * - Maximum value: 450
 * - Smooth increase inside every time window.
 * - Never exceed 450 and never go below 10.
 * 
 * Time Windows (IST):
 * 🌅 5:00 AM – 8:59 AM → 10–45
 * ☀️ 9:00 AM – 12:59 PM → 45–120
 * 🍛 1:00 PM – 4:59 PM → 120–220
 * 🌆 5:00 PM – 8:59 PM → 220–340
 * 🌃 9:00 PM – 12:59 AM → 340–450 (Peak Nostalgia Hours)
 * 🌙 1:00 AM – 4:59 AM → 180–260
 */

export interface TimeRange {
  min: number;
  max: number;
}

/**
 * Resolves current hour, minute, and second strictly in Asia/Kolkata (IST, UTC+5:30)
 */
export function getISTTime(date: Date = new Date()): { hour: number; minute: number; second: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    let hour = 0;
    let minute = 0;
    let second = 0;
    for (const p of parts) {
      if (p.type === 'hour') {
        const val = parseInt(p.value, 10);
        hour = val === 24 ? 0 : val;
      } else if (p.type === 'minute') {
        minute = parseInt(p.value, 10);
      } else if (p.type === 'second') {
        second = parseInt(p.value, 10);
      }
    }
    return { hour, minute, second };
  } catch {
    // Robust mathematical UTC+5:30 offset fallback
    const utcMs = date.getTime() + (date.getTimezoneOffset() * 60000);
    const istDate = new Date(utcMs + (330 * 60000));
    return {
      hour: istDate.getHours(),
      minute: istDate.getMinutes(),
      second: istDate.getSeconds(),
    };
  }
}

/**
 * 7 - 8 Second Global Synchronized Time Slots
 * Every 15 seconds contains two slots:
 * - Slot 1: 0ms to 7000ms (7 seconds)
 * - Slot 2: 7000ms to 15000ms (8 seconds)
 * This guarantees that every user worldwide transitions at the exact same second.
 */
const SLOT_CYCLE_MS = 15000;

export function getSlotForEpoch(epochMs: number): number {
  const block = Math.floor(epochMs / SLOT_CYCLE_MS);
  const offset = epochMs % SLOT_CYCLE_MS;
  return offset < 7000 ? block * 2 : block * 2 + 1;
}

export function getMsUntilNextSlot(epochMs: number): number {
  const offset = epochMs % SLOT_CYCLE_MS;
  return offset < 7000 ? (7000 - offset) : (SLOT_CYCLE_MS - offset);
}

/**
 * 32-bit Integer Hash for deterministic, global pseudo-randomness
 */
function hashSlot(slot: number): number {
  let h = (slot ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

/**
 * Organic fluctuation model that produces authentic step changes (+2, -2, +4, -5, etc.)
 * synchronized for every visitor based on the universal slot index.
 */
export function getDeterministicOffset(slot: number, min: number, max: number): number {
  // Harmonic waves create natural crowd ebb and flow
  const w1 = Math.sin(slot * 0.38) * 2.6;
  const w2 = Math.cos(slot * 0.18) * 2.0;
  const w3 = Math.sin(slot * 0.09) * 1.3;

  // Discrete micro-jitter simulating individual arrivals/departures (+2, -2, +4, -5 etc.)
  const jitter = ((hashSlot(slot) % 7) - 3) * 0.65;

  // Scale slightly by window amplitude
  const windowSpan = max - min;
  const scale = Math.min(1.15, Math.max(0.70, windowSpan / 90));

  return Math.round((w1 + w2 + w3 + jitter) * scale);
}

export function getISTTargetRange(hour: number): TimeRange {
  if (hour >= 5 && hour < 9) return { min: 10, max: 45 };
  if (hour >= 9 && hour < 13) return { min: 45, max: 120 };
  if (hour >= 13 && hour < 17) return { min: 120, max: 220 };
  if (hour >= 17 && hour < 21) return { min: 220, max: 340 };
  if (hour >= 21 || hour === 0) return { min: 340, max: 450 };
  return { min: 180, max: 260 };
}

/**
 * Calculates deterministic simulated listener count based strictly on IST time and slot.
 * Guarantees every user worldwide gets the EXACT same count at the exact same moment.
 */
export function calculateISTListenerCount(
  hour: number,
  minute: number,
  second: number = 0,
  slot?: number
): number {
  let min = 10;
  let max = 45;
  let elapsedMinutes = 0;

  if (hour >= 5 && hour < 9) {
    // 5:00 AM – 8:59 AM → 10–45
    min = 10;
    max = 45;
    elapsedMinutes = (hour - 5) * 60 + minute + (second / 60);
  } else if (hour >= 9 && hour < 13) {
    // 9:00 AM – 12:59 PM → 45–120
    min = 45;
    max = 120;
    elapsedMinutes = (hour - 9) * 60 + minute + (second / 60);
  } else if (hour >= 13 && hour < 17) {
    // 1:00 PM – 4:59 PM → 120–220
    min = 120;
    max = 220;
    elapsedMinutes = (hour - 13) * 60 + minute + (second / 60);
  } else if (hour >= 17 && hour < 21) {
    // 5:00 PM – 8:59 PM → 220–340
    min = 220;
    max = 340;
    elapsedMinutes = (hour - 17) * 60 + minute + (second / 60);
  } else if (hour >= 21 || hour === 0) {
    // 9:00 PM – 12:59 AM → 340–450 (Peak Nostalgia Hours)
    min = 340;
    max = 450;
    elapsedMinutes = (hour === 0 ? (180 + minute) : (hour - 21) * 60 + minute) + (second / 60);
  } else {
    // 1:00 AM – 4:59 AM → 180–260 (hour >= 1 && hour < 5)
    min = 180;
    max = 260;
    elapsedMinutes = (hour - 1) * 60 + minute + (second / 60);
  }

  // 4 hours per window = 240 minutes
  const fraction = Math.max(0, Math.min(1, elapsedMinutes / 240));
  const base = min + (max - min) * fraction;

  const currentSlot = slot !== undefined ? slot : getSlotForEpoch(Date.now());
  const offset = getDeterministicOffset(currentSlot, min, max);
  const total = Math.round(base + offset);

  // Absolute hard clamping guarantees [10, 450] bounds
  return Math.max(10, Math.min(450, total));
}

/**
 * Returns the current listener count according to IST time right now.
 * Pure function of time — 100% synchronized for all visitors.
 */
export function getCurrentISTListenerCount(date: Date = new Date()): number {
  const { hour, minute, second } = getISTTime(date);
  const slot = getSlotForEpoch(date.getTime());
  return calculateISTListenerCount(hour, minute, second, slot);
}

class PresenceService {
  private listeners: ((info: PresenceInfo) => void)[] = [];
  private currentCount: number;
  private timerId: ReturnType<typeof setTimeout> | null = null;
  private isStarted = false;

  constructor() {
    this.currentCount = getCurrentISTListenerCount();
    this.setupLifecycle();
  }

  private setupLifecycle() {
    if (typeof document === 'undefined') return;

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        // Immediately sync to the global universal slot count
        this.update();
        if (this.isStarted && this.listeners.length > 0) {
          this.scheduleNextTick();
        }
      } else {
        this.clearTimer();
      }
    });
  }

  public getCurrentPresence(): PresenceInfo {
    return {
      displayedListenerCount: this.currentCount,
    };
  }

  public start() {
    this.update();
    if (this.isStarted) {
      if (this.timerId === null && typeof document !== 'undefined' && document.visibilityState === 'visible') {
        this.scheduleNextTick();
      }
      return;
    }
    this.isStarted = true;
    if (typeof document === 'undefined' || document.visibilityState === 'visible') {
      this.scheduleNextTick();
    }
  }

  public stop() {
    this.isStarted = false;
    this.clearTimer();
  }

  private clearTimer() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  /**
   * Refreshes the listener count every 7 - 8 seconds at synchronized global slot boundaries.
   * Every user worldwide transitions at the exact same millisecond.
   */
  private scheduleNextTick() {
    this.clearTimer();
    if (!this.isStarted || (typeof document !== 'undefined' && document.visibilityState === 'hidden')) {
      return;
    }

    const now = Date.now();
    const msRemaining = getMsUntilNextSlot(now);
    // Add small 50ms buffer to reliably cross into the new slot
    const delay = Math.max(150, msRemaining + 50);

    this.timerId = setTimeout(() => {
      this.update();
      this.scheduleNextTick();
    }, delay);
  }

  /**
   * Updates count for the current synchronized time slot and notifies subscribers if changed.
   */
  public update() {
    const newCount = getCurrentISTListenerCount();
    if (newCount !== this.currentCount) {
      this.currentCount = newCount;
      this.notifyListeners();
    }
  }

  public subscribe(callback: (info: PresenceInfo) => void): () => void {
    this.listeners.push(callback);
    
    // Immediately emit current state to subscriber
    try {
      callback(this.getCurrentPresence());
    } catch {
      // Ignore subscriber error
    }

    // Auto-start if first subscriber
    if (this.listeners.length === 1) {
      this.start();
    }

    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
      if (this.listeners.length === 0) {
        this.stop();
      }
    };
  }

  private notifyListeners() {
    const info = this.getCurrentPresence();
    this.listeners.forEach((cb) => {
      try {
        cb(info);
      } catch {
        // Prevent subscriber error from breaking loop
      }
    });
  }
}

export const presenceService = new PresenceService();

