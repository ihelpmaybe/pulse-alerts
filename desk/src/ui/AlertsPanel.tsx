export function AlertsPanel() {
  return (
    <div className="panel-body">
      <p className="lede">
        Local Telegram alerts. Prove the feed before BotFather tokens go live.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Swap size</h2>
          <p>Big PulseX / HEX swaps over MIN_USD.</p>
          <span className="status">alert.py</span>
        </article>
        <article className="card">
          <h2>Dry-run</h2>
          <p className="mono">python alert.py --dry-run --once</p>
          <span className="status">ready</span>
        </article>
        <article className="card">
          <h2>More alerts</h2>
          <p>Whale, price band, RPC beat — see ideas/ and bots/_template/.</p>
          <span className="status stub">queued</span>
        </article>
      </div>
      <pre className="mono">{`From repo root:
  SETUP.cmd
  python alert.py --dry-run --once
  START.cmd`}</pre>
    </div>
  );
}
