import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Voix de Gooli : synthèse vocale du navigateur (gratuite, sans serveur).
 * Les navigateurs n'autorisent le son qu'après un premier geste du visiteur (clic, touche) :
 * `unlocked` passe à true à ce moment-là.
 */
export function useVoice() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem('gooli-voice') !== 'off'; } catch { return true; }
  });
  const [speaking, setSpeaking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const voice = useRef<SpeechSynthesisVoice | null>(null);
  const queue = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const pick = () => {
      const fr = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('fr'));
      const prefer = ['Google français', 'Denise', 'Audrey', 'Amélie', 'Amelie', 'Marie', 'Julie', 'Hortense', 'Vivienne'];
      voice.current =
        prefer.map((n) => fr.find((v) => v.name.includes(n))).find(Boolean) ??
        fr.find((v) => v.lang.toLowerCase() === 'fr-fr') ??
        fr[0] ??
        null;
    };
    pick();
    speechSynthesis.addEventListener('voiceschanged', pick);
    const unlock = () => setUnlocked(true);
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', pick);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    speechSynthesis.cancel();
    queue.current = 0;
    setSpeaking(false);
  }, [supported]);

  /** Ajoute une phrase à dire (les phrases s'enchaînent). */
  const say = useCallback(
    (text: string) => {
      if (!supported || !enabled || !text.trim()) return;
      const u = new SpeechSynthesisUtterance(text.replace(/GooliDev/gi, 'Gouli Dève').replace(/Gooli/g, 'Gouli'));
      u.lang = 'fr-FR';
      if (voice.current) u.voice = voice.current;
      u.rate = 1.04;
      u.pitch = 1.12;
      queue.current += 1;
      u.onstart = () => setSpeaking(true);
      const done = () => {
        queue.current = Math.max(0, queue.current - 1);
        if (queue.current === 0) setSpeaking(false);
      };
      u.onend = done;
      u.onerror = done;
      speechSynthesis.speak(u);
    },
    [supported, enabled]
  );

  const toggle = useCallback(() => {
    setEnabled((v) => {
      const next = !v;
      try { localStorage.setItem('gooli-voice', next ? 'on' : 'off'); } catch { /* stockage indisponible */ }
      if (!next && supported) speechSynthesis.cancel();
      return next;
    });
  }, [supported]);

  return { supported, enabled, speaking, unlocked, say, stop, toggle };
}
