// ── Lead story: the top forecast, styled as a magazine feature ───────

const LeadStory = ({ coin, onOpen, onAlert }) => {
  return (
    <article style={{ padding: '56px 64px 48px 64px', background: 'var(--paper)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 }}>
        <Kicker>Lead Forecast · No. 01 · Highest Conviction</Kicker>
        <Kicker color="var(--muted)">Window: next 24 hours</Kicker>
      </div>
      <DoubleRule />

      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 56, marginTop: 32 }}>
        {/* Headline column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <CoinGlyph sym={coin.sym} size={52} />
            <div>
              <div className="serif" style={{ fontSize: 26, letterSpacing: '-0.02em' }}>{coin.name}</div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--muted)', textTransform: 'uppercase' }}>
                {coin.sym} · {coin.cat}
              </div>
            </div>
          </div>

          <h1 className="serif" style={{
            fontSize: 68, lineHeight: 1.02, letterSpacing: '-0.025em',
            margin: '0 0 20px 0', fontWeight: 400
          }}>
            <span className="italic">“</span>{coin.deep.headline}<span className="italic">”</span>
          </h1>

          <p style={{
            fontSize: 17, lineHeight: 1.55, color: 'var(--ink-2)',
            maxWidth: 560, margin: '0 0 28px 0'
          }}>
            {coin.deep.body}
          </p>

          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <button onClick={() => onOpen(coin)} style={btnPrimary}>Read the full forecast →</button>
            <button onClick={() => onAlert(coin)} style={btnGhost}>Set alert</button>
          </div>
        </div>

        {/* Numeric column */}
        <aside style={{ borderLeft: '1px solid var(--ink)', paddingLeft: 40 }}>
          <Kicker color="var(--muted)">Projected upside · 24h</Kicker>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
            <span className="serif" style={{ fontSize: 112, lineHeight: 0.9, letterSpacing: '-0.035em', color: 'var(--up)' }}>
              +{coin.forecast.toFixed(1)}
            </span>
            <span className="serif italic" style={{ fontSize: 40, color: 'var(--up)' }}>%</span>
          </div>

          <div style={{ margin: '22px 0 18px 0' }}>
            <Sparkline data={coin.spark} w={320} h={84} color="var(--up)" fill={true} />
          </div>

          <Rule color="var(--ink)" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, marginTop: 14 }}>
            <Stat label="Price now" value={`$${coin.price.toFixed(3)}`} />
            <Stat label="24h volume" value={`$${coin.vol24h}M`} />
            <Stat label="Confidence" valueNode={
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <ConfidenceDots value={coin.confidence} />
                <span className="mono" style={{ fontSize: 13 }}>{Math.round(coin.confidence*100)}%</span>
              </span>
            } />
            <Stat label="Target" value={`$${(coin.price * (1 + coin.forecast/100)).toFixed(3)}`} />
          </div>
        </aside>
      </div>

      <div style={{ marginTop: 40 }}>
        <Rule color="var(--ink)" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, padding: '20px 0 0 0' }}>
          <Catalyst label="Catalyst in" value="11 hours" detail="Mainnet v2 activation" />
          <Catalyst label="Primary signal" value="News / Catalyst" detail="Score 90 / 100" />
          <Catalyst label="Risk flag" value="Sell-the-news" detail="22–34% retrace in comps" />
        </div>
      </div>
    </article>
  );
};

const Stat = ({ label, value, valueNode }) => (
  <div style={{ padding: '14px 0', borderBottom: '1px solid var(--rule)' }}>
    <Kicker color="var(--muted)">{label}</Kicker>
    <div className="serif" style={{ fontSize: 24, marginTop: 4, letterSpacing: '-0.01em' }}>
      {valueNode ?? value}
    </div>
  </div>
);

const Catalyst = ({ label, value, detail }) => (
  <div>
    <Kicker color="var(--muted)">{label}</Kicker>
    <div className="serif" style={{ fontSize: 22, marginTop: 4, letterSpacing: '-0.01em' }}>{value}</div>
    <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 3 }}>{detail}</div>
  </div>
);

const btnPrimary = {
  background: 'var(--ink)', color: 'var(--paper)',
  border: 'none', padding: '12px 18px',
  fontFamily: 'inherit', fontSize: 13, letterSpacing: '0.04em',
  cursor: 'pointer'
};
const btnGhost = {
  background: 'transparent', color: 'var(--ink)',
  border: '1px solid var(--ink)', padding: '12px 18px',
  fontFamily: 'inherit', fontSize: 13, letterSpacing: '0.04em',
  cursor: 'pointer'
};

Object.assign(window, { LeadStory, btnPrimary, btnGhost });
