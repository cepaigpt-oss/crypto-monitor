// ── Shared visual primitives ──────────────────────────────────────────

// Editorial serif numeric
const BigNum = ({ children, size=48 }) => (
  <span className="serif" style={{ fontSize: size, lineHeight: 0.95, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{children}</span>
);

// Thin rule
const Rule = ({ color='var(--rule)', weight=1, style={} }) => (
  <div style={{ height: weight, background: color, ...style }} />
);

// Double rule (editorial flourish)
const DoubleRule = () => (
  <div>
    <Rule color="var(--ink)" weight={1} />
    <div style={{ height: 3 }} />
    <Rule color="var(--ink)" weight={1} />
  </div>
);

// Small-caps kicker label
const Kicker = ({ children, color='var(--ink)' }) => (
  <div style={{
    fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase',
    fontWeight: 500, color
  }}>{children}</div>
);

// Sparkline — simple line (chart_style 0)
const Sparkline = ({ data, w=160, h=44, color='var(--up)', fill=false }) => {
  if (!data || !data.length) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pad = 2;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    return [x, y];
  });
  const poly = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const area = `${pts[0][0]},${h} ` + poly + ` ${pts[pts.length-1][0]},${h}`;
  return (
    <svg width={w} height={h} style={{ display: 'block', overflow: 'visible' }}>
      {fill && <polygon points={area} fill={color} opacity="0.08" />}
      <polyline points={poly} fill="none" stroke={color} strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2.2" fill={color} />
    </svg>
  );
};

// Signal bar — thin rule with filled portion
const SignalBar = ({ value, label, w=90 }) => {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: w }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-2)' }}>
        <span>{label}</span>
        <span className="mono" style={{ color: 'var(--ink)' }}>{pct}</span>
      </div>
      <div style={{ position: 'relative', height: 2, background: 'var(--rule)' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, background: 'var(--ink)' }} />
      </div>
    </div>
  );
};

// Confidence dots (out of 5)
const ConfidenceDots = ({ value }) => {
  const filled = Math.round(value * 5);
  return (
    <span style={{ display: 'inline-flex', gap: 3, verticalAlign: 'middle' }}>
      {[0,1,2,3,4].map(i => (
        <span key={i} style={{
          width: 7, height: 7, borderRadius: '50%',
          border: '1px solid var(--ink)',
          background: i < filled ? 'var(--ink)' : 'transparent'
        }}/>
      ))}
    </span>
  );
};

// Numeric pct with + or −
const PctDelta = ({ value, size=14, bold=false }) => {
  const up = value >= 0;
  return (
    <span className="mono" style={{
      fontSize: size, fontWeight: bold ? 500 : 400,
      color: up ? 'var(--up)' : 'var(--down)',
      fontVariantNumeric: 'tabular-nums'
    }}>
      {up ? '+' : ''}{value.toFixed(1)}%
    </span>
  );
};

// Coin glyph — circular monogram made from symbol initials. No brand logos.
const CoinGlyph = ({ sym, size=40, bg='var(--ink)', fg='var(--paper)' }) => {
  const letters = sym.slice(0, 2);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: bg, color: fg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Instrument Serif', serif",
      fontSize: size * 0.44, letterSpacing: '-0.02em',
      flexShrink: 0,
    }}>{letters}</div>
  );
};

Object.assign(window, { BigNum, Rule, DoubleRule, Kicker, Sparkline, SignalBar, ConfidenceDots, PctDelta, CoinGlyph });
