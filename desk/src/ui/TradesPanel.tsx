export function TradesPanel() {
  return (
    <div className="panel-body">
      <p className="lede">
        Trade plans only. This lane never holds keys and never broadcasts.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Plan card</h2>
          <p>Example: grid rungs under mid — display only.</p>
          <span className="status stub">no send</span>
        </article>
        <article className="card">
          <h2>Wallet</h2>
          <p>Not connected. Connect stacks stay out of this boilerplate.</p>
          <span className="status stub">off</span>
        </article>
      </div>
      <div className="row">
        <button type="button" className="btn btn-primary" disabled>
          Build plan (soon)
        </button>
        <span className="mono">dry / plan-only</span>
      </div>
    </div>
  );
}
