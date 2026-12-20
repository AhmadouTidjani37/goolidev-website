import { useCallback, useEffect, useRef, useState, type FormEvent, type PointerEvent as RPointerEvent } from 'react';
import { GooliBot, type Mood } from './GooliBot';
import { useVoice } from './useVoice';
import { site } from '../../data/site';

type Msg = { role: 'user' | 'assistant'; content: string };
type Bubble = { text: string; chips?: string[] } | null;

const GREETING = 'Bienvenue chez GooliDev ! Je suis Gooli. Vous avez besoin d’un site web, d’une application mobile ou d’un design ?';
const CHIPS = ['Un site web', 'Une application', 'Un flyer ou un logo', 'Voir les prix'];
const TIPS: Record<string, string> = {
  'section-services': 'Dites-moi votre projet, je vous oriente vers le bon service.',
  'section-realisations': 'LoumoTbr est en ligne : vous pouvez le tester sur votre téléphone.',
  'section-offres': 'Un site vitrine démarre à 50 000 francs CFA. Je vous aide à choisir ?',
  'section-contact': 'Un simple message WhatsApp suffit : réponse sous 24 heures.',
};
const FALLBACK = `Je n’arrive pas à répondre pour le moment. Écrivez à l’équipe sur WhatsApp au ${site.phoneCM}.`;

const clamp = (v: number, a = -1, b = 1) => Math.max(a, Math.min(b, v));

export function GooliAssistant() {
  const voice = useVoice();
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- taille et position ---
  const [vw, setVw] = useState(() => window.innerWidth);
  const [vh, setVh] = useState(() => window.innerHeight);
  const small = vw < 768;
  const S = small ? 80 : 128;
  const H = S * 1.2;
  const home = useCallback(() => ({ x: vw - S - (small ? 12 : 28), y: vh - H - (small ? 12 : 20) }), [vw, vh, S, H, small]);
  const [pos, setPos] = useState(() => ({ x: window.innerWidth + 40, y: window.innerHeight * 0.55 }));
  const [facing, setFacing] = useState(1);
  const [dragging, setDragging] = useState(false);

  // --- expression ---
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);
  const [mouth, setMouth] = useState(0);
  const [wave, setWave] = useState(false);
  const [hover, setHover] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [joy, setJoy] = useState(false);

  // --- conversation ---
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState<Bubble>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const pendingGreeting = useRef<string | null>(null);
  const tipsShown = useRef(new Set<string>());
  const listRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(pos);
  posRef.current = pos;

  const moveTo = useCallback((x: number, y: number) => {
    setFacing(x < posRef.current.x - 4 ? -1 : 1);
    setPos({ x, y });
  }, []);

  useEffect(() => {
    const onResize = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Garde Gooli dans l'écran après un redimensionnement
  useEffect(() => {
    setPos((p) => ({ x: clamp(p.x, 8, vw - S - 8), y: clamp(p.y, 90, vh - H - 8) }));
  }, [vw, vh, S, H]);

  // --- arrivée et accueil ---
  useEffect(() => {
    const t1 = window.setTimeout(() => {
      const h = home();
      moveTo(h.x, h.y);
    }, 1200);
    const t2 = window.setTimeout(() => {
      setWave(true);
      setJoy(true);
      setBubble({ text: GREETING, chips: CHIPS });
      pendingGreeting.current = GREETING;
      voice.say(GREETING); // ne parle que si le navigateur l'autorise déjà
    }, 2600);
    const t3 = window.setTimeout(() => { setWave(false); setJoy(false); }, 6200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Si le son était bloqué, Gooli dit bonjour dès le premier geste du visiteur
  useEffect(() => {
    if (!voice.unlocked || !pendingGreeting.current) return;
    const id = window.setTimeout(() => {
      if (pendingGreeting.current && !voice.speaking) voice.say(pendingGreeting.current);
      pendingGreeting.current = null;
    }, 120);
    return () => clearTimeout(id);
  }, [voice.unlocked]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (voice.speaking) pendingGreeting.current = null; }, [voice.speaking]);

  // --- regard qui suit la souris ou le doigt ---
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const p = posRef.current;
      const cx = p.x + S / 2, cy = p.y + H * 0.38;
      setLook({ x: clamp((e.clientX - cx) / 320), y: clamp((e.clientY - cy) / 320) });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onMove); };
  }, [S, H]);

  // --- clignements naturels (parfois doubles) ---
  useEffect(() => {
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 130);
        if (Math.random() < 0.25) window.setTimeout(() => { setBlink(true); window.setTimeout(() => setBlink(false), 120); }, 260);
        loop();
      }, 2200 + Math.random() * 3800);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  // --- bouche synchronisée sur la voix ---
  useEffect(() => {
    if (!voice.speaking) { setMouth(0); return; }
    const id = window.setInterval(() => setMouth(0.25 + Math.random() * 0.75), 105);
    return () => clearInterval(id);
  }, [voice.speaking]);

  // --- promenade libre dans la page ---
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (open || dragging || hover || bubble || busy) return;
      const spots = small
        ? [home(), { x: 12, y: vh - H - 12 }]
        : [
            home(),
            { x: vw - S - 70, y: vh * 0.42 },
            { x: 36, y: vh - H - 30 },
            { x: 40, y: vh * 0.36 },
            { x: vw * 0.62, y: vh - H - 24 },
          ];
      const cur = posRef.current;
      const next = spots.filter((s) => Math.hypot(s.x - cur.x, s.y - cur.y) > 80);
      const s = next[Math.floor(Math.random() * next.length)];
      if (s) moveTo(s.x, s.y);
    }, 15000);
    return () => clearInterval(id);
  }, [reduce, open, dragging, hover, bubble, busy, small, vw, vh, S, H, home, moveTo]);

  // --- la bulle disparaît toute seule ---
  useEffect(() => {
    if (!bubble || open) return;
    const id = window.setTimeout(() => setBubble(null), bubble.chips ? 14000 : 8000);
    return () => clearTimeout(id);
  }, [bubble, open]);

  // --- petits conseils selon la section visitée ---
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (!e.isIntersecting || tipsShown.current.has(id) || open) continue;
          tipsShown.current.add(id);
          setBubble({ text: TIPS[id] });
          setJoy(true);
          window.setTimeout(() => setJoy(false), 1600);
          if (voice.unlocked) voice.say(TIPS[id]);
        }
      },
      { threshold: 0.45 }
    );
    const t = window.setTimeout(() => {
      Object.keys(TIPS).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    }, 9000); // on laisse d'abord l'accueil se terminer
    return () => { clearTimeout(t); io.disconnect(); };
  }, [open, voice]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  // --- ouvrir la discussion ---
  const openChat = useCallback(() => {
    setOpen(true);
    setBubble(null);
    const h = home();
    moveTo(h.x, h.y);
    setMessages((m) => (m.length ? m : [{ role: 'assistant', content: GREETING }]));
  }, [home, moveTo]);

  // --- envoyer un message à DeepSeek (réponse en direct) ---
  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || busy) return;
      pendingGreeting.current = null;
      voice.stop();
      if (!open) openChat();
      const history: Msg[] = [...(messages.length ? messages : [{ role: 'assistant' as const, content: GREETING }]), { role: 'user', content: q }];
      setMessages([...history, { role: 'assistant', content: '' }]);
      setInput('');
      setBusy(true);
      setThinking(true);
      let full = '';
      let spoken = 0;
      try {
        const res = await fetch('/api/gooli', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.slice(-12) }),
        });
        if (!res.ok || !res.body) throw new Error(String(res.status));
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          full += dec.decode(value, { stream: true });
          setThinking(false);
          setMessages([...history, { role: 'assistant', content: full }]);
          // Gooli dit chaque phrase dès qu'elle est complète
          const rest = full.slice(spoken);
          const m = rest.match(/^[\s\S]*?[.!?…](\s|$)/);
          if (m && m[0].trim().length > 2 && /\s$/.test(m[0])) {
            voice.say(m[0].trim());
            spoken += m[0].length;
          }
        }
        const tail = full.slice(spoken).trim();
        if (tail) voice.say(tail);
        if (!full.trim()) throw new Error('vide');
      } catch {
        setMessages([...history, { role: 'assistant', content: FALLBACK }]);
        voice.say(FALLBACK);
      } finally {
        setBusy(false);
        setThinking(false);
        setJoy(true);
        window.setTimeout(() => setJoy(false), 1800);
      }
    },
    [busy, messages, open, openChat, voice]
  );

  // --- glisser-déposer de la mascotte ---
  const drag = useRef<{ dx: number; dy: number; sx: number; sy: number; moved: boolean } | null>(null);
  const onDown = (e: RPointerEvent<HTMLButtonElement>) => {
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y, sx: e.clientX, sy: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMoveDrag = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
    d.moved = true;
    setDragging(true);
    setPos({ x: clamp(e.clientX - d.dx, 4, vw - S - 4), y: clamp(e.clientY - d.dy, 70, vh - H - 4) });
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) { window.setTimeout(() => setDragging(false), 50); return; }
    if (open) setOpen(false); else openChat();
  };

  const mood: Mood = voice.speaking ? 'talk' : thinking ? 'think' : joy || hover ? 'happy' : 'idle';
  const lookNow = open && !voice.speaking ? { x: -0.7, y: -0.2 } : look;
  const onRight = pos.x + S / 2 > vw / 2;
  const panelW = Math.min(380, vw - 24);

  return (
    <>
      {/* Bulle de dialogue */}
      {bubble && !open && (
        <div
          role="status"
          className="gooli-pop fixed z-[61] w-[min(320px,calc(100vw-24px))] rounded-2xl border border-white/10 bg-ink-800/95 p-4 text-sm leading-relaxed text-slate-100 shadow-[0_20px_60px_-20px_rgba(14,125,194,0.8)] backdrop-blur-xl"
          style={{
            left: onRight ? undefined : clamp(pos.x, 12, vw - 332),
            right: onRight ? clamp(vw - pos.x - S, 12, vw - 332) : undefined,
            bottom: vh - pos.y + 8,
          }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ion">Gooli</p>
          <p className="mt-1">{bubble.text}</p>
          {bubble.chips && (
            <div className="mt-3 flex flex-wrap gap-2">
              {bubble.chips.map((c) => (
                <button key={c} onClick={() => send(c)} className="rounded-full border border-neon/40 bg-neon/10 px-3 py-1.5 text-xs font-medium text-ion transition hover:bg-neon/20">
                  {c}
                </button>
              ))}
            </div>
          )}
          <button aria-label="Fermer la bulle" onClick={() => setBubble(null)} className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-slate-400 hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}

      {/* Fenêtre de discussion */}
      {open && (
        <section
          role="dialog"
          aria-label="Discussion avec Gooli"
          className="gooli-pop fixed z-[61] flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800/[0.97] backdrop-blur-xl shadow-[0_30px_90px_-25px_rgba(0,0,0,0.9)]"
          style={{ width: panelW, height: Math.min(520, vh - H - 60), right: small ? 12 : 28, bottom: H + (small ? 18 : 28) }}
        >
          <header className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
            <div>
              <p className="font-display text-base font-semibold text-white">Gooli</p>
              <p className="flex items-center gap-2 text-[11px] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Assistante GooliDev · en ligne</p>
            </div>
            <div className="flex items-center gap-1">
              {voice.supported && (
                <button
                  onClick={voice.toggle}
                  aria-label={voice.enabled ? 'Couper la voix de Gooli' : 'Activer la voix de Gooli'}
                  aria-pressed={voice.enabled}
                  className="grid h-9 w-9 place-items-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 9v6h4l5 4V5L8 9H4z" />
                    {voice.enabled ? <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
                  </svg>
                </button>
              )}
              <button onClick={() => { setOpen(false); voice.stop(); }} aria-label="Fermer la discussion" className="grid h-9 w-9 place-items-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-gradient-to-br from-brand-500 to-neon text-white' : 'rounded-bl-md border border-white/[0.07] bg-white/[0.04] text-slate-100'}`}>
                  {m.content || <span className="inline-flex gap-1 py-1"><span className="gooli-dot" /><span className="gooli-dot [animation-delay:.15s]" /><span className="gooli-dot [animation-delay:.3s]" /></span>}
                </p>
              </div>
            ))}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {CHIPS.map((c) => (
                  <button key={c} onClick={() => send(c)} className="rounded-full border border-neon/40 bg-neon/10 px-3 py-1.5 text-xs font-medium text-ion transition hover:bg-neon/20">{c}</button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={(e: FormEvent) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-white/[0.08] p-3">
            <label htmlFor="gooli-input" className="sr-only">Votre message à Gooli</label>
            <input
              id="gooli-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={600}
              autoComplete="off"
              placeholder="Écrivez votre question…"
              className="h-11 flex-1 rounded-xl border border-white/10 bg-ink-900/80 px-4 text-sm text-white placeholder:text-slate-500 focus:border-neon/60 focus:outline-none"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Envoyer" className="btn-primary grid h-11 w-11 place-items-center rounded-xl text-white disabled:opacity-40">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
          <a href={site.whatsappUrl()} target="_blank" rel="noopener noreferrer" className="border-t border-white/[0.06] py-2.5 text-center text-xs text-slate-400 transition hover:text-ion">
            Parler à un humain sur WhatsApp
          </a>
        </section>
      )}

      {/* Gooli */}
      <button
        aria-label={open ? 'Fermer la discussion avec Gooli' : 'Parler avec Gooli, l’assistante GooliDev'}
        onPointerDown={onDown}
        onPointerMove={onMoveDrag}
        onPointerUp={onUp}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (open) setOpen(false); else openChat(); } }}
        className="fixed left-0 top-0 z-[62] touch-none select-none outline-none focus-visible:ring-2 focus-visible:ring-neon rounded-3xl"
        style={{
          width: S,
          height: H,
          transform: `translate(${pos.x}px, ${pos.y}px)`,
          transition: dragging || reduce ? 'none' : 'transform 1.8s cubic-bezier(.45,.05,.25,1)',
          cursor: dragging ? 'grabbing' : 'pointer',
        }}
      >
        <span className="gooli-float block h-full w-full">
          <span className="block h-full w-full transition-transform duration-500" style={{ transform: `scaleX(${facing})` }}>
          <GooliBot lookX={lookNow.x * facing} lookY={lookNow.y} blink={blink} mood={mood} mouth={mouth} wave={wave || (hover && !open)} className="h-full w-full drop-shadow-[0_14px_24px_rgba(14,125,194,0.55)]" />
          </span>
        </span>
      </button>
    </>
  );
}
