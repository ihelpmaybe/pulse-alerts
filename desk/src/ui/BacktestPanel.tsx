export function BacktestPanel() {
  return (
    <div className="panel-body">
      <p className="lede">
        Backtest and chart lab slot. Wire Freqtrade or Jesse later — CEX data
        first. Pulse DEX execution is a separate problem.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Chart</h2>
          <p>Placeholder pane for candle / equity plots.</p>
          <span className="status stub">empty</span>
        </article>
        <article className="card">
          <h2>Run</h2>
          <p>No engine installed. Desk shell only.</p>
          <span className="status stub">stub</span>
        </article>
        <article className="card">
          <h2>Metrics</h2>
          <p>Win rate, drawdown, trade list — after an engine lands.</p>
          <span className="status stub">stub</span>
        </article>
      </div>
      <div className="row">
        <button type="button" className="btn" disabled>
          Run backtest
        </button>
        <button type="button" className="btn" disabled>
          Open plot
        </button>
      </div>
    </div>
  );
}
