// ── Main App ─────────────────────────────────────────────────────────

const APP_COINS = window.CRYPTO_DATA.COINS;
const APP_FORECAST_DATE = window.CRYPTO_DATA.FORECAST_DATE;

function Masthead({ onToggleTweaks }) {
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const tstr = now.toISOString().slice(11, 19) + ' UTC';
  return (
    <header style={{ padding: '28px 64px 0 64px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
        <div style={{ display: 'flex', gap: 28, alignItems: 'flex-end' }}>
          <Kicker>Vol. IV · Issue 112 · Apr 19, 2026</Kicker>
          <Kicker color="var(--muted)">Published daily at 14:00 UTC</Kicker>
        </div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
          LIVE · {tstr}
          <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: 'var(--up)', marginLeft: 8, verticalAlign: 'middle' }}/>
        </div>
      </div>
      <DoubleRule />
      <div style={{ textAlign: 'center', padding: '22px 0 18px 0' }}>
        <h1 className="serif" style={{
          fontSize: 96, lineHeight: 0.95,
          letterSpacing: '-0.035em', margin: 0, fontWeight: 400
        }}>
          The Forecast
        </h1>
        <div className="serif italic" style={{ fontSize: 20, color: 'var(--muted)', marginTop: 8 }}>
          Cryptocurrencies likely to grow 10% or more in the next 24 hours — screened, scored, and explained.
        </div>
      </div>
      <Rule color="var(--ink)" />

      {/* Scan strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', padding: '14px 0', borderBottom: '1px solid var(--ink)' }}>
        <ScanStat label="Assets screened" value="14,802" />
        <ScanStat label="Met threshold" value={`${APP_COINS.length}`} />
        <ScanStat label="Model version" value="v4.2" />
        <ScanStat label="Next refresh" value="4m 22s" />
        <ScanStat label="Horizon" value="24 hours" last />
      </div>
    </header>
  );
}

const ScanStat = ({ label, value, last }) => (
  <div style={{ padding: '0 22px', borderRight: last ? 'none' : '1px solid var(--rule)' }}>
    <Kicker color="var(--muted)">{label}</Kicker>
    <div className="serif" style={{ fontSize: 24, letterSpacing: '-0.01em', marginTop: 2 }}>{value}</div>
  </div>
);

function Footer() {
  return (
    <footer style={{ padding: '40px 64px 60px 64px', marginTop: 40 }}>
      <DoubleRule />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, fontSize: 12, color: 'var(--muted)' }}>
        <div>
          <div className="serif" style={{ fontSize: 20, color: 'var(--ink)', letterSpacing: '-0.01em' }}>The Forecast</div>
          <div style={{ marginTop: 4 }}>A daily crypto-monitor. Model v4.2. Horizon 24h. Threshold ≥ 10%.</div>
        </div>
        <div style={{ maxWidth: 380, textAlign: 'right' }} className="serif italic">
          Forecasts are probabilistic outputs of a statistical model. Nothing on this page is investment advice. Fictional tickers used for illustration.
        </div>
      </div>
    </footer>
  );
}

function App() {
  const defaults = window.TWEAK_DEFAULTS;
  const [tweaks, setTweaksState] = React.useState(defaults);
  const [tweaksOpen, setTweaksOpen] = React.useState(false);
  const [openCoin, setOpenCoin] = React.useState(null);
  const [alertCoin, setAlertCoin] = React.useState(null);
  const [toast, setToast] = React.useState(null);

  // Parent protocol — expose tweaks toggle
  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const setTweaks = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaksState(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  const [lead, ...rest] = APP_COINS;

  const onAlertSave = ({ coin }) => {
    setAlertCoin(null);
    setToast(`Alert saved for ${coin.sym}`);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div>
      <Masthead />
      <LeadStory
        coin={lead}
        onOpen={(c) => setOpenCoin(c)}
        onAlert={(c) => setAlertCoin(c)}
      />

      {/* Section header */}
      <div style={{ padding: '10px 64px 0 64px' }}>
        <Rule color="var(--ink)" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '28px 0 18px 0' }}>
          <div>
            <Kicker>Also on the list</Kicker>
            <h2 className="serif" style={{ fontSize: 48, letterSpacing: '-0.025em', margin: '6px 0 0 0', fontWeight: 400 }}>
              Nineteen more to watch
            </h2>
            <div className="serif italic" style={{ fontSize: 17, color: 'var(--muted)', marginTop: 4 }}>
              Ranked by model-implied upside. Each entry explains the signal behind the call.
            </div>
          </div>
          <div style={{ textAlign: 'right' }} className="mono">
            <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>SORT</div>
            <div style={{ fontSize: 14, color: 'var(--ink)', marginTop: 2, letterSpacing: '0.04em' }}>
              Forecast upside · desc
            </div>
          </div>
        </div>
        <Rule color="var(--ink)" />
      </div>

      {/* Body — list or grid */}
      <div style={{ padding: '0 64px 20px 64px' }}>
        {tweaks.layout === 'list' ? (
          <div>
            {rest.map((c, i) => (
              <ListRow
                key={c.sym}
                coin={c}
                idx={i}
                density={tweaks.density}
                showSignals={tweaks.showSignalsColumn}
                onOpen={(c) => setOpenCoin(c)}
                onAlert={(c) => setAlertCoin(c)}
              />
            ))}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 20,
            paddingTop: 24,
          }}>
            {rest.map((c) => (
              <CoinCard
                key={c.sym}
                coin={c}
                density={tweaks.density}
                showSignals={tweaks.showSignalsColumn}
                onOpen={(c) => setOpenCoin(c)}
                onAlert={(c) => setAlertCoin(c)}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />

      <DeepDive coin={openCoin} onClose={() => setOpenCoin(null)} onAlert={(c) => { setOpenCoin(null); setAlertCoin(c); }} />
      <AlertsModal coin={alertCoin} onClose={() => setAlertCoin(null)} onSave={onAlertSave} />
      {toast && <Toast message={toast} />}

      <TweaksPanel open={tweaksOpen} state={tweaks} setState={setTweaks} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
