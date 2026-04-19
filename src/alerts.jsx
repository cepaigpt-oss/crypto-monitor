// ── Alerts modal ─────────────────────────────────────────────────────

const AlertsModal = ({ coin, onClose, onSave }) => {
  const [trigger, setTrigger] = React.useState('target');
  const [channel, setChannel] = React.useState('push');
  const [threshold, setThreshold] = React.useState(5);

  if (!coin) return null;

  const target = coin.price * (1 + coin.forecast / 100);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <Kicker>Set an alert</Kicker>
        <DoubleRule />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '22px 0 10px 0' }}>
          <CoinGlyph sym={coin.sym} size={46} />
          <div>
            <div className="serif" style={{ fontSize: 28, letterSpacing: '-0.02em' }}>{coin.name}</div>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--muted)', textTransform: 'uppercase' }}>
              {coin.sym} · current ${formatPrice(coin.price)}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <Kicker color="var(--muted)">Trigger</Kicker>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
            <Choice active={trigger === 'target'}    onClick={() => setTrigger('target')}
              label="Price hits forecast target"
              detail={`$${formatPrice(target)} · +${coin.forecast.toFixed(1)}% from now`} />
            <Choice active={trigger === 'percent'} onClick={() => setTrigger('percent')}
              label={`Price moves more than ${threshold}% in an hour`}
              detail="Either direction — sudden break alert" />
            <Choice active={trigger === 'signal'} onClick={() => setTrigger('signal')}
              label="Any signal score exceeds 90"
              detail="Momentum, volume, social, on-chain, whale, news" />
            <Choice active={trigger === 'catalyst'} onClick={() => setTrigger('catalyst')}
              label="30 minutes before next catalyst"
              detail="Mainnet v2 activation · 11h from now" />
          </div>
        </div>

        {trigger === 'percent' && (
          <div style={{ marginTop: 20 }}>
            <Kicker color="var(--muted)">Threshold · {threshold}%</Kicker>
            <input type="range" min="1" max="20" value={threshold}
              onChange={(e) => setThreshold(+e.target.value)}
              style={{ width: '100%', marginTop: 8, accentColor: 'var(--ink)' }} />
          </div>
        )}

        <div style={{ marginTop: 22 }}>
          <Kicker color="var(--muted)">Deliver via</Kicker>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {['push','email','telegram','webhook'].map(c => (
              <button key={c} onClick={() => setChannel(c)} style={{
                padding: '8px 14px', fontFamily: 'inherit', fontSize: 12,
                letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer',
                background: channel === c ? 'var(--ink)' : 'transparent',
                color: channel === c ? 'var(--paper)' : 'var(--ink)',
                border: '1px solid var(--ink)'
              }}>{c}</button>
            ))}
          </div>
        </div>

        <Rule style={{ margin: '26px 0 18px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="serif italic" style={{ fontSize: 14, color: 'var(--muted)' }}>
            Alerts expire after the 24-hour forecast window.
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={btnGhost} onClick={onClose}>Cancel</button>
            <button style={btnPrimary} onClick={() => onSave({ coin, trigger, channel, threshold })}>Save alert</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Choice = ({ active, label, detail, onClick }) => (
  <button onClick={onClick} style={{
    textAlign: 'left', padding: '12px 14px', cursor: 'pointer',
    background: active ? 'var(--paper-2)' : 'transparent',
    border: active ? '1px solid var(--ink)' : '1px solid var(--rule-2)',
    fontFamily: 'inherit'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 12, height: 12, borderRadius: '50%',
        border: '1px solid var(--ink)',
        background: active ? 'var(--ink)' : 'transparent',
        flexShrink: 0
      }}/>
      <div className="serif" style={{ fontSize: 17 }}>{label}</div>
    </div>
    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, paddingLeft: 22 }}>{detail}</div>
  </button>
);

// Toast for confirmation
const Toast = ({ message }) => (
  <div style={{
    position: 'fixed', bottom: 30, left: '50%', transform: 'translateX(-50%)',
    background: 'var(--ink)', color: 'var(--paper)',
    padding: '12px 22px',
    fontSize: 13, letterSpacing: '0.04em',
    boxShadow: '4px 4px 0 var(--rule-2)',
    zIndex: 100,
  }}>{message}</div>
);

Object.assign(window, { AlertsModal, Toast });
