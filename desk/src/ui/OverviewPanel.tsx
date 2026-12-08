export function OverviewPanel() {
  return (
    <div className="panel-body">
      <p className="lede">
        Pulse Automation desk boilerplate. Side lanes for alerts, automation,
        dry trade plans, and backtests. Not financial advice.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Alerts</h2>
          <p>Root alert.py — PulseX / HEX swap size → Telegram.</p>
          <span className="status">live script</span>
        </article>
        <article className="card">
          <h2>Automation</h2>
          <p>catalog/ + recipes/ — wrap n8n before inventing glue.</p>
          <span className="status stub">boilerplate</span>
        </article>
        <article className="card">
          <h2>Trades</h2>
          <p>Plan cards only. No wallet connect in this shell.</p>
          <span className="status stub">stub</span>
        </article>
        <article className="card">
          <h2>Backtest</h2>
          <p>Slot for Freqtrade / Jesse lab — not wired yet.</p>
          <span className="status stub">stub</span>
        </article>
        <article className="card">
          <h2>Research</h2>
          <p>OSS shortlist, smoke doctrine, closed-bot map, money models.</p>
          <span className="status">research/</span>
        </article>
      </div>
    </div>
  );
}
