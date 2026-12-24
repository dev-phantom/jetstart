import React, { useCallback, useEffect, useRef, useState } from 'react';

type Look = { accent: string; radius: number; title: string; sp: number };
const START: Look = { accent: '#1467FF', radius: 6, title: 'Groceries', sp: 16 };
/** Each press of S saves the next edit. The last one goes back to the start. */
const EDITS: { was: string; now: string; look: Partial<Look> }[] = [
  { was: 'accent = Color.Blue', now: 'accent = Color.Red', look: { accent: '#F0431E' } },
  { was: 'RoundedCornerShape(6.dp)', now: 'RoundedCornerShape(20.dp)', look: { radius: 20 } },
  { was: 'Text("Groceries")', now: 'Text("Saturday shop")', look: { title: 'Saturday shop' } },
  { was: 'fontSize = 16.sp', now: 'fontSize = 19.sp', look: { sp: 19 } },
  { was: 'git stash pop', now: 'git stash', look: START },
];
const ITEMS = ['Rice', 'Plantain', 'Tomatoes', 'Eggs'];
const STAGES = ['Compiling Home.kt', 'Sending it to the running app', 'Updated'];

function App({ look, flash }: { look: Look; flash: boolean }) {
  const [ticked, setTicked] = useState<string[]>([]);
  return (
    <div className={`mini${flash ? ' lit' : ''}`} style={{ '--a': look.accent, '--r': `${look.radius}px`, fontSize: look.sp } as React.CSSProperties}>
      <b>{look.title}</b>
      {ITEMS.map((i) => (
        <button key={i} role="checkbox" aria-checked={ticked.includes(i)} onClick={() => setTicked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]))}>
          <i />
          {i}
        </button>
      ))}
    </div>
  );
}

export default function SaveKey() {
  const box = useRef<HTMLElement>(null);
  const [look, setLook] = useState(START);
  const [at, setAt] = useState(0);
  const [stage, setStage] = useState(-1);
  const [down, setDown] = useState(false);
  const busy = stage === 0 || stage === 1;
  const edit = EDITS[at];
  const last = at === EDITS.length - 1;

  const save = useCallback(() => {
    if (busy) return;
    if (stage === 2) setAt((at + 1) % EDITS.length);
    setStage(0);
  }, [busy, stage, at]);

  useEffect(() => {
    if (stage === 0) {
      const t = setTimeout(() => setStage(1), 420);
      return () => clearTimeout(t);
    }
    if (stage === 1) {
      const t = setTimeout(() => {
        setLook((l) => ({ ...l, ...EDITS[at].look }));
        setStage(2);
      }, 420);
      return () => clearTimeout(t);
    }
  }, [stage, at]);

  // Ctrl+S really works while this part of the page is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (e.key.toLowerCase() !== 's' || !(e.ctrlKey || e.metaKey) || !r || r.top > innerHeight * 0.6 || r.bottom < innerHeight * 0.4) return;
      e.preventDefault();
      setDown(true);
      setTimeout(() => setDown(false), 140);
      save();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [save]);

  const flash = stage === 2;
  return (
    <section className="save wrap" ref={box}>
      <div className="save-copy">
        <h2>Save the file and every screen updates</h2>
        <p>Tick a few things on the list first. JetStart swaps the code inside the running app. The ticks are kept in a ViewModel, so they’re still there afterwards.</p>
        <div className="keys">
          <button className={`key${down ? ' down' : ''}`} onClick={save} aria-label="Save the file">
            <small>Ctrl</small>S
          </button>
          <p className="edit" aria-live="polite">
            <code>{last ? 'Undo everything' : stage === 2 ? edit.now : <><s>{edit.was}</s>{edit.now}</>}</code>
            <span>{stage < 0 ? 'Not saved yet' : STAGES[stage]}</span>
          </p>
        </div>
      </div>
      <div className="screens">
        <figure className="phone"><App look={look} flash={flash} /><figcaption>Your phone</figcaption></figure>
        <figure className="emu"><div className="chrome">Pixel 7</div><App look={look} flash={flash} /><figcaption>Android emulator</figcaption></figure>
        <figure className="web"><div className="chrome">localhost</div><App look={look} flash={flash} /><figcaption>Browser</figcaption></figure>
      </div>
    </section>
  );
}
