export const accessibilityStorageKey = 'portfolio.accessibility.v1';
export const textSizes = [100, 125, 150, 200] as const;
export interface AccessibilityPreferences {
  textSize: (typeof textSizes)[number];
  highContrast: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
}

const defaults: AccessibilityPreferences = {
  textSize: 100, highContrast: false, highlightLinks: false, reduceMotion: false,
};
const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function parsePreferences(value: string | null): AccessibilityPreferences {
  try {
    const saved: unknown = JSON.parse(value ?? 'null');
    if (!saved || typeof saved !== 'object') return { ...defaults };
    const record = saved as Record<string, unknown>;
    return {
      textSize: textSizes.find((size) => size === record.textSize) ?? 100,
      highContrast: record.highContrast === true,
      highlightLinks: record.highlightLinks === true,
      reduceMotion: record.reduceMotion === true,
    };
  } catch { return { ...defaults }; }
}

function readPreferences(): AccessibilityPreferences {
  try { return parsePreferences(localStorage.getItem(accessibilityStorageKey)); }
  catch { return { ...defaults }; }
}

let preferences = readPreferences();
export const getAccessibilityPreferences = (): AccessibilityPreferences => ({ ...preferences });
export const isMotionReduced = () => preferences.reduceMotion || systemMotion.matches;

function applyPreferences() {
  const root = document.documentElement;
  if (preferences.textSize === 100) root.style.removeProperty('font-size');
  else root.style.fontSize = `${preferences.textSize}%`;
  root.toggleAttribute('data-a11y-contrast', preferences.highContrast);
  root.toggleAttribute('data-a11y-links', preferences.highlightLinks);
  root.toggleAttribute('data-a11y-motion', isMotionReduced());
  document.dispatchEvent(new CustomEvent('portfolio:accessibility-change'));
}

/** Los errores de almacenamiento no impiden usar los controles durante la visita. */
export function setAccessibilityPreferences(next: AccessibilityPreferences, reset = false): boolean {
  preferences = reset ? { ...defaults } : parsePreferences(JSON.stringify(next));
  applyPreferences();
  try {
    if (reset) localStorage.removeItem(accessibilityStorageKey);
    else localStorage.setItem(accessibilityStorageKey, JSON.stringify(preferences));
    return true;
  } catch { return false; }
}

systemMotion.addEventListener('change', applyPreferences);
window.addEventListener('storage', (event) => {
  if (event.key !== accessibilityStorageKey && event.key !== null) return;
  preferences = event.key === null ? { ...defaults } : parsePreferences(event.newValue);
  applyPreferences();
});
applyPreferences();
