export function AutomationPanel() {
  return (
    <div className="panel-body">
      <p className="lede">
        Visual and scripted automation. Prefer n8n recipes over a second bot
        framework.
      </p>
      <div className="grid">
        <article className="card">
          <h2>Catalog</h2>
          <p>Which stacks to wrap (Telegram API, n8n, DexScreener, subgraph).</p>
          <span className="status">catalog/</span>
        </article>
        <article className="card">
          <h2>Recipes</h2>
          <p>Schedule → HTTP Pulse feed → Telegram. JSON exports later.</p>
          <span className="status stub">recipes/</span>
        </article>
        <article className="card">
          <h2>Bot template</h2>
          <p>Copy bots/_template/ for each new watcher.</p>
          <span className="status">ready</span>
        </article>
      </div>
    </div>
  );
}
