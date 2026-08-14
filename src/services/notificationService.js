/**
 * Notification Service — Handles Web Notifications, Audio Synthesis, and Preferences
 */

const SETTINGS_KEY = 'fw-notification-settings';

const DEFAULT_SETTINGS = {
  browserEnabled: true,
  audioEnabled: true,
  volume: 0.8, // 0.0 to 1.0
  minSeverity: 'ALL', // 'ALL', 'WARNING', 'CRITICAL'
};

// Singleton AudioContext for Web Audio synthesis
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Check browser support for Native Notifications
 */
export function isNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window;
}

/**
 * Get current browser notification permission
 */
export function getNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

/**
 * Request notification permission from browser
 */
export async function requestNotificationPermission() {
  if (!isNotificationSupported()) return 'unsupported';
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (err) {
    console.warn('[NotificationService] Permission request failed:', err);
    return Notification.permission;
  }
}

/**
 * Send desktop native browser notification
 */
export function sendNativeNotification(title, options = {}) {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  try {
    const n = new Notification(title, {
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: options.tag || 'floodwatch-alert',
      renotify: true,
      silent: true, // We handle our own audio synthesis for sound
      body: options.body || '',
      ...options,
    });

    if (options.onClick) {
      n.onclick = (e) => {
        window.focus();
        options.onClick(e);
      };
    }

    // Auto close after 8s
    setTimeout(() => {
      try { n.close(); } catch (_) {}
    }, 8000);

    return true;
  } catch (err) {
    console.warn('[NotificationService] Native notification failed:', err);
    return false;
  }
}

/**
 * Synthesize sound alerts using Web Audio API (no external MP3/WAV required)
 */
export function playAlertSound(severity = 'CRITICAL', volume = 0.8) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = Math.max(0, Math.min(1, volume));

    if (severity === 'CRITICAL') {
      // Emergency dual-tone siren sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      
      osc.frequency.setValueAtTime(880, now); // A5
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.2); // A4
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.6);

      gain.gain.setValueAtTime(0.15 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.7);
    } else if (severity === 'WARNING') {
      // Heavy storm warning chime (two pleasant tones)
      [659.25, 523.25].forEach((freq, i) => { // E5, C5
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + (i * 0.15));

        gain.gain.setValueAtTime(0.12 * vol, now + (i * 0.15));
        gain.gain.exponentialRampToValueAtTime(0.001, now + (i * 0.15) + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + (i * 0.15));
        osc.stop(now + (i * 0.15) + 0.35);
      });
    } else {
      // General alert chime
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5

      gain.gain.setValueAtTime(0.1 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (err) {
    console.warn('[NotificationService] Audio play failed:', err);
  }
}

/**
 * Load notification settings from localStorage
 */
export function getNotificationSettings() {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch (e) {
    return DEFAULT_SETTINGS;
  }
}

/**
 * Save notification settings to localStorage
 */
export function saveNotificationSettings(settings) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn('[NotificationService] Failed to save settings:', e);
  }
}
