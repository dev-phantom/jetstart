import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';

const SKIES = ['7CC7FF', 'FFC94D', 'FF9E8A', '9BE3A8', 'FFFFFF'];
const SKY_NAMES = ['sky blue', 'yellow', 'coral', 'green', 'white'];

type Part = 'column' | 'text' | 'button';

/** A number in the code. Drag it sideways, or use the arrow keys. */
function Num({ value, min, max, step, label, onChange }: { value: number; min: number; max: number; step: number; label: string; onChange: (n: number) => void }) {
  const from = useRef<{ x: number; v: number } | null>(null);
  const set = (n: number) => onChange(Math.max(min, Math.min(max, Math.round(n / step) * step)));
  return (
    <span
      className="tok num"
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onPointerDown={(e) => {
        from.current = { x: e.clientX, v: value };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => from.current && set(from.current.v + ((e.clientX - from.current.x) * (max - min)) / 320)}
      onPointerUp={() => { from.current = null; }}
      onPointerCancel={() => { from.current = null; }}
      onKeyDown={(e) => {
        const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key];
        if (d) {
          e.preventDefault();
          set(value + d);
        }
      }}
    >
      {value}
    </span>
  );
}

const K = ({ children }: { children: React.ReactNode }) => <span className="kw">{children}</span>;

export default function LiveHero() {
  const [sky, setSky] = useState(0);
  const [text, setText] = useState('Hot reload for Jetpack Compose');
  const [size, setSize] = useState(112);
  const [radius, setRadius] = useState(18);
  const [taps, setTaps] = useState(0);
  const [lit, setLit] = useState<{ part: Part; n: number } | null>(null);

  const edit = (part: Part) => setLit((l) => ({ part, n: (l?.n ?? 0) + 1 }));
  useEffect(() => {
    if (!lit) return;
    const t = setTimeout(() => setLit({ ...lit, part: '' as Part }), 700);
    return () => clearTimeout(t);
  }, [lit?.n]);
  const on = (p: Part) => (lit?.part === p ? ' lit' : '');

  return (
    <section className={`live${on('column')}`} style={{ background: `#${SKIES[sky]}` }}>
      <div className="live-app">
        <h1 className={`live-text${on('text')}`} style={{ '--sp': size } as React.CSSProperties}>
          {text || '\u00a0'}
        </h1>
        <p>Save a Kotlin file and the app changes on your phone while it’s still running. There’s nothing to reinstall and nothing to restart.</p>
        <div className="live-row">
          <Link className="btn" to="/docs/getting-started/quick-start">Get started</Link>
          <button className={`btn line${on('button')}`} style={{ borderRadius: radius }} onClick={() => setTaps((t) => t + 1)}>
            Taps: {taps}
          </button>
        </div>
      </div>

      <div className="sheet">
        <div className="sheet-top">
          <b>Home.kt</b>
          <span aria-live="polite">
            {!lit ? 'This page runs on the code below. Change anything in blue.' : taps ? `Reloaded, and taps is still ${taps}.` : 'Reloaded. Now tap the button a few times and change something else.'}
          </span>
        </div>
        <pre>
          <code>
            <span className="an">@Composable</span>{'\n'}
            <K>fun</K> Home() = Column(Modifier.background(Color(
            <button
              className="tok"
              aria-label={`Background, ${SKY_NAMES[sky]}. Press for the next colour`}
              onClick={() => { setSky((sky + 1) % SKIES.length); edit('column'); }}
            >
              <i style={{ background: `#${SKIES[sky]}` }} />0xFF{SKIES[sky]}
            </button>
            ))) {'{\n'}
            {'    '}<K>val</K> app: AppState = viewModel(){'\n'}
            {'    '}Text("
            <input
              className="tok"
              aria-label="Headline text"
              value={text}
              maxLength={48}
              spellCheck={false}
              style={{ width: `${Math.max(text.length, 1)}ch` }}
              onChange={(e) => { setText(e.target.value); edit('text'); }}
            />
            ", fontSize = <Num value={size} min={48} max={168} step={4} label="Headline size" onChange={(n) => { setSize(n); edit('text'); }} />.sp){'\n'}
            {'    '}Button({'{ app.taps++ }'}, shape = RoundedCornerShape(
            <Num value={radius} min={0} max={29} step={1} label="Button corner radius" onChange={(n) => { setRadius(n); edit('button'); }} />
            .dp)) {'{ '}Text("Taps: ${'{app.taps}'}"){' }\n}'}
          </code>
        </pre>
      </div>
    </section>
  );
}
