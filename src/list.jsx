// ── Ranked list of candidate coins ───────────────────────────────────

const SIGNAL_LABELS = {
  momentum: 'Mom.',
  volume: 'Vol.',
  social: 'Soc.',
  onchain: 'Chain',
  whale: 'Whale',
  news: 'News'
};

// Which signal is "primary" for a coin — highest score
const topSignalOf = (signals) => {
  let best = null, score = -1;
  for (const [k, v] of Object.entries(signals)) {
    if (v > score) { score = v; best = k; }
  }
  const names = {
    momentum: 'Momentum', volume: 'Volume surge', social: 'Social velocity',
    onchain: 'On-chain flow', whale: 'Whale activity', news: 'News catalyst'
  };
  return { key: best, name: names[best], score };
};

// List item (editorial magazine index row)
const ListRow = ({ coin, idx, density, showSignals, onOpen, onAlert }) => {
  const cozy = density === 'compact';
  const pad = cozy ? '14px 0' : '22px 0';
  const top = topSignalOf(coin.signals);
  return (
    <div
      onClick={() => onOpen(coin)}
      style={{
        padding: pad,
        borderBottom: '1px solid var(--rule)',
        display: 'grid',
        gridTemplateColumns: showSignals
          ? '40px 1.4fr 1fr 0.9fr 1.6fr 0.7fr 110px'
          : '40px 1.5fr 1fr 1fr 0.9fr 140px',
        gap: 20,
        alignItems: 'center',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--paper-2)'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
      {/* Rank */}
      <div className="serif" style={{ fontSize: 28, color: 'var(--muted)', letterSpacing: '-0.02em', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
        {String(idx + 2).padStart(2, '0')}
      </div>

      {/* Name + category */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        <CoinGlyph sym={coin.sym} size={cozy ? 30 : 38} />
        <div style={{ minWidth: 0 }}>
          <div className="serif" style={{ fontSize: cozy ? 19 : 22, letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {coin.name}
          </div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            {coin.sym} · {coin.cat}
          </div>
        </div>
      </div>

      {/* Price */}
      <div>
        <Kicker color="var(--muted)">Price</Kicker>
        <div className="mono" style={{ fontSize: 15, marginTop: 2 }}>${formatPrice(coin.price)}</div>
      </div>

      {/* Forecast */}
      <div>
        <Kicker color="var(--muted)">24h target</Kicker>
        <div className="serif" style={{ fontSize: cozy ? 22 : 26, color: 'var(--up)', letterSpacing: '-0.02em', marginTop: 2 }}>
          +{coin.forecast.toFixed(1)}<span style={{ fontSize: '0.6em', fontStyle: 'italic' }}>%</span>
        </div>
      </div>

      {showSignals ? (
        <>
          {/* Signals row */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {Object.keys(SIGNAL_LABELS).map(k => (
              <MiniSignal key={k} label={SIGNAL_LABELS[k]} value={coin.signals[k]} highlight={k === top.key} />
            ))}
          </div>
          {/* Spark */}
          <Sparkline data={coin.spark} w={90} h={28} color="var(--up)" />
          {/* Actions */}
          <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
            <IconBtn title="Read forecast" onClick={(e) => { e.stopPropagation(); onOpen(coin); }} label="Read →" />
            <IconBtn title="Set alert"  onClick={(e) => { e.stopPropagation(); onAlert(coin); }} label="Alert" ghost />
          </div>
        </>
      ) : (
        <>
          {/* Top signal */}
          <div>
            <Kicker color="var(--muted)">Primary signal</Kicker>
            <div className="serif italic" style={{ fontSize: 17, marginTop: 2 }}>{top.name}</div>
          </div>
          {/* Spark */}
          <Sparkline data={coin.spark} w={110} h={30} color="var(--up)" />
          {/* Actions */}
          <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
            <IconBtn title="Read forecast" onClick={(e) => { e.stopPropagation(); onOpen(coin); }} label="Read →" />
            <IconBtn title="Set alert"  onClick={(e) => { e.stopPropagation(); onAlert(coin); }} label="Alert" ghost />
          </div>
        </>
      )}
    </div>
  );
};

const MiniSignal = ({ label, value, highlight }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    minWidth: 34
  }}>
    <div className="mono" style={{
      fontSize: 11, lineHeight: 1,
      color: highlight ? 'var(--ink)' : 'var(--muted)',
      fontWeight: highlight ? 500 : 400
    }}>{value}</div>
    <div style={{ width: 28, height: 2, background: 'var(--rule)', marginTop: 3, position: 'relative' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${value}%`, background: highlight ? 'var(--ink)' : 'var(--ink-2)' }} />
    </div>
    <div style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>{label}</div>
  </div>
);

const IconBtn = ({ label, ghost, ...props }) => (
  <button {...props} style={{
    background: ghost ? 'transparent' : 'var(--ink)',
    color: ghost ? 'var(--ink)' : 'var(--paper)',
    border: ghost ? '1px solid var(--ink)' : '1px solid var(--ink)',
    padding: '6px 10px',
    fontFamily: 'inherit', fontSize: 11, letterSpacing: '0.06em',
    textTransform: 'uppercase', cursor: 'pointer'
  }}>{label}</button>
);

// Card layout (grid variant)
const CoinCard = ({ coin, density, showSignals, onOpen, onAlert }) => {
  const cozy = density === 'compact';
  const top = topSignalOf(coin.signals);
  return (
    <div
      onClick={() => onOpen(coin)}
      style={{
        border: '1px solid var(--rule-2)',
        background: 'var(--paper)',
        padding: cozy ? 18 : 24,
        cursor: 'pointer',
        display: 'flex', flexDirection: 'column', gap: cozy ? 12 : 16,
        transition: 'transform 120ms ease, box-shadow 120ms ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '4px 4px 0 var(--ink)'; e.currentTarget.style.transform = 'translate(-2px,-2px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <CoinGlyph sym={coin.sym} size={cozy ? 32 : 38} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="serif" style={{ fontSize: cozy ? 19 : 22, letterSpacing: '-0.01em' }}>{coin.name}</div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            {coin.sym} · {coin.cat}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <Kicker color="var(--muted)">24h forecast</Kicker>
          <div className="serif" style={{ fontSize: 44, color: 'var(--up)', letterSpacing: '-0.025em', lineHeight: 1 }}>
            +{coin.forecast.toFixed(1)}<span style={{ fontSize: '0.55em', fontStyle: 'italic' }}>%</span>
          </div>
        </div>
        <Sparkline data={coin.spark} w={110} h={44} color="var(--up)" fill />
      </div>

      <Rule />

      {showSignals && (
        <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
          {Object.keys(SIGNAL_LABELS).map(k => (
            <MiniSignal key={k} label={SIGNAL_LABELS[k]} value={coin.signals[k]} highlight={k === top.key} />
          ))}
        </div>
      )}

      <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5, fontStyle: 'italic' }} className="serif">
        {coin.why}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
          ${formatPrice(coin.price)} · conf {Math.round(coin.confidence * 100)}%
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <IconBtn label="Read →" onClick={(e) => { e.stopPropagation(); onOpen(coin); }} />
          <IconBtn label="Alert" ghost onClick={(e) => { e.stopPropagation(); onAlert(coin); }} />
        </div>
      </div>
    </div>
  );
};

function formatPrice(p) {
  if (p >= 10) return p.toFixed(2);
  if (p >= 1)  return p.toFixed(3);
  if (p >= 0.01) return p.toFixed(4);
  return p.toFixed(5);
}

Object.assign(window, { ListRow, CoinCard, formatPrice, topSignalOf, SIGNAL_LABELS, MiniSignal, IconBtn });
