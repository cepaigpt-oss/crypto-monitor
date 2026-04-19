// ── Tweaks panel ─────────────────────────────────────────────────────

const TweaksPanel = ({ open, state, setState }) => {
  if (!open) return null;
  return (
    <div className="tweaks open">
      <h4>Tweaks</h4>

      <div className="tweak-row">
        <label>Density</label>
        <div className="seg">
          <button className={state.density === 'compact' ? 'on' : ''} onClick={() => setState({ density: 'compact' })}>Compact</button>
          <button className={state.density === 'comfortable' ? 'on' : ''} onClick={() => setState({ density: 'comfortable' })}>Comfort</button>
        </div>
      </div>

      <div className="tweak-row">
        <label>Signals col</label>
        <div className="seg">
          <button className={state.showSignalsColumn ? 'on' : ''} onClick={() => setState({ showSignalsColumn: true })}>Show</button>
          <button className={!state.showSignalsColumn ? 'on' : ''} onClick={() => setState({ showSignalsColumn: false })}>Hide</button>
        </div>
      </div>

      <div className="tweak-row">
        <label>Layout</label>
        <div className="seg">
          <button className={state.layout === 'list' ? 'on' : ''} onClick={() => setState({ layout: 'list' })}>List</button>
          <button className={state.layout === 'grid' ? 'on' : ''} onClick={() => setState({ layout: 'grid' })}>Grid</button>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { TweaksPanel });
