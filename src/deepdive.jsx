// ── Deep-dive panel (side drawer) ────────────────────────────────────

const DeepDive = ({ coin, onClose, onAlert }) => {
  if (!coin) return null;
  const top = topSignalOf(coin.signals);
  const signalOrder = ['momentum','volume','social','onchain','whale','news'];
  const signalNames = {
    momentum: 'Momentum',
    volume: 'Volume surge',
    social: 'Social sentiment',
    onchain: 'On-chain flow',
    whale: 'Whale activity',
    news: 'News catalysts'
  };
  const signalBlurbs = {
    momentum: '7-day moving average crossed the 30-day average at 09:22 UTC. RSI at 62 (not yet overbought).',
    volume: 'Spot volume is running 2.8× the 30-day average. Order-book depth within 2% of mid is up 41%.',
    social: 'Mentions on X + Farcaster up sharply vs. baseline. Sentiment score trending net-positive.',
    onchain: 'Active addresses +54% W/W. New wallets interacting with the core contract at a 60-day high.',
    whale: 'Top-100 wallets accumulated net positive over the last 72 hours. No cluster-linked selling.',
    news: 'Scheduled catalyst window inside the forecast horizon. Embargo lifts with material announcements.'
  };

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 40,
      background: 'rgba(26,24,20,0.25)',
      display: 'flex', justifyContent: 'flex-end'
    }} onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(720px, 94vw)',
          height: '100vh', overflowY: 'auto',
          background: 'var(--paper)',
          borderLeft: '1px solid var(--ink)',
          padding: '40px 56px 80px 56px',
          boxShadow: '-12px 0 0 0 var(--ink), -13px 0 32px rgba(0,0,0,0.08)',
        }}>
        {/* Masthead */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Kicker>The Forecast · Deep-dive</Kicker>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            fontFamily: 'inherit', fontSize: 12, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--muted)'
          }}>Close · ESC</button>
        </div>
        <DoubleRule />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 28 }}>
          <CoinGlyph sym={coin.sym} size={56} />
          <div>
            <div className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', lineHeight: 1 }}>{coin.name}</div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: 4 }}>
              {coin.sym} · {coin.cat} · Forecast confidence {Math.round(coin.confidence*100)}%
            </div>
          </div>
        </div>

        <h2 className="serif" style={{
          fontSize: 44, letterSpacing: '-0.02em', lineHeight: 1.1,
          margin: '28px 0 16px 0', fontWeight: 400
        }}>
          <span className="italic">“</span>{coin.deep?.headline || coin.why}<span className="italic">”</span>
        </h2>

        {/* Numeric strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--ink)', margin: '16px 0 28px 0' }}>
          <StripCell label="Upside" big valueColor="var(--up)" value={`+${coin.forecast.toFixed(1)}%`} />
          <StripCell label="Now" value={`$${formatPrice(coin.price)}`} />
          <StripCell label="Target" value={`$${formatPrice(coin.price * (1 + coin.forecast/100))}`} />
          <StripCell label="24h vol" value={`$${coin.vol24h}M`} last />
        </div>

        {/* Price chart */}
        <div style={{ border: '1px solid var(--rule)', padding: 20, background: 'var(--paper-2)', marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <Kicker>7-day price · projected 24h</Kicker>
            <Kicker color="var(--muted)">Shaded = forecast band</Kicker>
          </div>
          <BigChart coin={coin} />
        </div>

        {/* Why it's forecast to grow */}
        <div style={{ marginBottom: 36 }}>
          <Kicker>Why it's forecast to grow</Kicker>
          <Rule color="var(--ink)" style={{ margin: '10px 0 18px 0' }} />
          <p className="serif" style={{
            fontSize: 22, lineHeight: 1.4, letterSpacing: '-0.005em',
            margin: 0, color: 'var(--ink-2)'
          }}>
            {coin.deep?.body || coin.why}
          </p>
        </div>

        {/* Signals breakdown */}
        <div style={{ marginBottom: 36 }}>
          <Kicker>Signals · 0–100</Kicker>
          <Rule color="var(--ink)" style={{ margin: '10px 0 18px 0' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {signalOrder.map(k => (
              <SignalRow
                key={k}
                name={signalNames[k]}
                score={coin.signals[k]}
                blurb={signalBlurbs[k]}
                primary={k === top.key}
              />
            ))}
          </div>
        </div>

        {/* Catalysts */}
        {coin.deep?.catalysts && (
          <div style={{ marginBottom: 36 }}>
            <Kicker>Catalyst timeline</Kicker>
            <Rule color="var(--ink)" style={{ margin: '10px 0 12px 0' }} />
            {coin.deep.catalysts.map((c, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 20, padding: '12px 0', borderBottom: '1px dashed var(--rule)' }}>
                <div className="mono" style={{ fontSize: 12, color: 'var(--ink)', letterSpacing: '0.04em' }}>{c.when}</div>
                <div className="serif" style={{ fontSize: 18, letterSpacing: '-0.005em' }}>{c.what}</div>
              </div>
            ))}
          </div>
        )}

        {/* Risks */}
        {coin.deep?.risks && (
          <div style={{ marginBottom: 36, background: 'var(--paper-2)', borderLeft: '3px solid var(--down)', padding: '16px 20px' }}>
            <Kicker color="var(--down)">Risks to the thesis</Kicker>
            <p className="serif italic" style={{ fontSize: 17, lineHeight: 1.5, margin: '8px 0 0 0', color: 'var(--ink-2)' }}>
              {coin.deep.risks}
            </p>
          </div>
        )}

        {/* Byline */}
        <Rule color="var(--ink)" />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 12, color: 'var(--muted)' }}>
          <span>Generated by the Monitor model — v4.2 · {window.CRYPTO_DATA.FORECAST_DATE}</span>
          <span>Not investment advice.</span>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
          <button onClick={() => onAlert(coin)} style={btnPrimary}>Alert me if target hits →</button>
          <button onClick={onClose} style={btnGhost}>Close</button>
        </div>
      </div>
    </div>
  );
};

const StripCell = ({ label, value, big, valueColor, last }) => (
  <div style={{ padding: '16px 18px', borderRight: last ? 'none' : '1px solid var(--ink)' }}>
    <Kicker color="var(--muted)">{label}</Kicker>
    <div className="serif" style={{
      fontSize: big ? 38 : 24, letterSpacing: '-0.02em',
      color: valueColor || 'var(--ink)', marginTop: 4, lineHeight: 1
    }}>{value}</div>
  </div>
);

const SignalRow = ({ name, score, blurb, primary }) => (
  <div style={{
    display: 'grid', gridTemplateColumns: '160px 1fr 60px',
    gap: 20, alignItems: 'center',
    padding: '14px 0', borderBottom: '1px solid var(--rule)'
  }}>
    <div className="serif" style={{ fontSize: 18, fontStyle: primary ? 'italic' : 'normal' }}>
      {primary && <span style={{ color: 'var(--up)', fontSize: 10, marginRight: 6, letterSpacing: '0.1em', textTransform: 'uppercase', fontStyle: 'normal' }}>Lead ·</span>}
      {name}
    </div>
    <div>
      <div style={{ fontSize: 13, color: 'var(--ink-2)', marginBottom: 6 }}>{blurb}</div>
      <div style={{ position: 'relative', height: 3, background: 'var(--rule)' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${score}%`, background: primary ? 'var(--up)' : 'var(--ink)' }} />
      </div>
    </div>
    <div className="mono" style={{ fontSize: 15, textAlign: 'right', fontWeight: primary ? 500 : 400 }}>{score}</div>
  </div>
);

// Big chart with forecast band
const BigChart = ({ coin }) => {
  const w = 600, h = 180;
  const data = coin.spark;
  const min = Math.min(...data), max = Math.max(...data);
  const range = (max - min) * 1.4 || 1;
  const yMin = min - range * 0.15;
  const pad = 8;
  // Split: first 18 historical, last 6 forecast
  const split = 18;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - yMin) / range) * (h - pad * 2);
    return [x, y];
  });
  const hist = pts.slice(0, split + 1).map(p => p.join(',')).join(' ');
  const fore = pts.slice(split).map(p => p.join(',')).join(' ');

  // Forecast band: widen around projected line
  const band = [];
  for (let i = split; i < pts.length; i++) {
    const spread = 6 + (i - split) * 4;
    band.push([pts[i][0], pts[i][1] - spread]);
  }
  for (let i = pts.length - 1; i >= split; i--) {
    const spread = 6 + (i - split) * 4;
    band.push([pts[i][0], pts[i][1] + spread]);
  }
  const bandStr = band.map(p => p.join(',')).join(' ');

  // Y-axis gridlines
  const yLabels = [0.2, 0.5, 0.8];

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      {yLabels.map((t, i) => (
        <line key={i} x1={0} x2={w} y1={pad + t*(h-pad*2)} y2={pad + t*(h-pad*2)} stroke="var(--rule)" strokeDasharray="2,3" strokeWidth="0.5" />
      ))}
      <polygon points={bandStr} fill="var(--up)" opacity="0.14" />
      <polyline points={hist} fill="none" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <polyline points={fore} fill="none" stroke="var(--up)" strokeWidth="1.6" strokeDasharray="4,3" strokeLinejoin="round" />
      <circle cx={pts[split][0]} cy={pts[split][1]} r="3" fill="var(--ink)" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="4" fill="var(--up)" />
      <text x={pts[split][0]+6} y={pts[split][1]-8} fontSize="10" fill="var(--ink-2)" fontFamily="JetBrains Mono">now</text>
      <text x={pts[pts.length-1][0]-40} y={pts[pts.length-1][1]-10} fontSize="10" fill="var(--up)" fontFamily="JetBrains Mono">+24h target</text>
    </svg>
  );
};

Object.assign(window, { DeepDive });
