export interface MascotOption {
  id: string;
  name: string;
  tagline: string;
  image: string;
}

export const MASCOTS: MascotOption[] = [
  {
    id: 'nova',
    name: 'Nova',
    tagline: 'Aim for moonshots',
    image: '/assets/mascots/nova.jpg',
  },
  {
    id: 'byte',
    name: 'Byte',
    tagline: 'Clever problem solver',
    image: '/assets/mascots/byte.jpg',
  },
  {
    id: 'sage',
    name: 'Sage',
    tagline: 'Calm under pressure',
    image: '/assets/mascots/sage.jpg',
  },
  {
    id: 'volt',
    name: 'Volt',
    tagline: 'Always energized',
    image: '/assets/mascots/volt.jpg',
  },
  {
    id: 'pixel',
    name: 'Pixel',
    tagline: 'Late-night coder',
    image: '/assets/mascots/pixel.jpg',
  },
  {
    id: 'zen',
    name: 'Zen',
    tagline: 'Steady momentum',
    image: '/assets/mascots/zen.jpg',
  },
  {
    id: 'dash',
    name: 'Dash',
    tagline: 'Fast learner',
    image: '/assets/mascots/dash.jpg',
  },
  {
    id: 'flip',
    name: 'Flip',
    tagline: 'Hands-on builder',
    image: '/assets/mascots/flip.jpg',
  },
  {
    id: 'spark',
    name: 'Spark',
    tagline: 'Bold innovator',
    image: '/assets/mascots/spark.jpg',
  },
  {
    id: 'milo',
    name: 'Milo',
    tagline: 'Focused & chill',
    image: '/assets/mascots/milo.jpg',
  },
];

const STORAGE_PREFIX = 'placeready-mascot-';

/**
 * Deterministic hash (FNV-1a 32-bit) so every distinct user account automatically
 * gets its own consistent 3D mascot before they ever manually pick one.
 */
export function getDefaultMascotId(seed: string): string {
  const input = seed || 'placeready-default';
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const index = Math.abs(hash >>> 0) % MASCOTS.length;
  return MASCOTS[index].id;
}

export function getMascotById(id: string | null | undefined): MascotOption {
  if (id) {
    const match = MASCOTS.find((m) => m.id === id);
    if (match) return match;
  }
  return MASCOTS[0];
}

export function loadUserMascotId(uid: string | null | undefined): string {
  if (!uid) return MASCOTS[0].id;
  try {
    const saved = localStorage.getItem(`${STORAGE_PREFIX}${uid}`);
    if (saved && MASCOTS.some((m) => m.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultMascotId(uid);
}

export function saveUserMascotId(uid: string, mascotId: string): void {
  if (!uid || !MASCOTS.some((m) => m.id === mascotId)) return;
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${uid}`, mascotId);
  } catch {
    // ignore storage errors
  }
}

export function pickRandomMascotId(excludeId?: string): string {
  const pool = excludeId ? MASCOTS.filter((m) => m.id !== excludeId) : MASCOTS;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  return chosen.id;
}
