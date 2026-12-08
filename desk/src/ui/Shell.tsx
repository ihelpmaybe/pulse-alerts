import type { LaneId } from "../lanes";
import { LANES } from "../lanes";
import { AlertsPanel } from "./AlertsPanel";
import { AutomationPanel } from "./AutomationPanel";
import { BacktestPanel } from "./BacktestPanel";
import { OverviewPanel } from "./OverviewPanel";
import { TradesPanel } from "./TradesPanel";

type Props = {
  lane: LaneId;
  onLane: (id: LaneId) => void;
};

function Panel({ lane }: { lane: LaneId }) {
  switch (lane) {
    case "alerts":
      return <AlertsPanel />;
    case "automation":
      return <AutomationPanel />;
    case "trades":
      return <TradesPanel />;
    case "backtest":
      return <BacktestPanel />;
    default:
      return <OverviewPanel />;
  }
}

export function Shell({ lane, onLane }: Props) {
  const meta = LANES.find((l) => l.id === lane) ?? LANES[0];

  return (
    <div className="shell">
      <nav className="nav" aria-label="Pulse Automation">
        <div className="nav-brand">
          <strong>Pulse Automation</strong>
          <span>desk · local</span>
        </div>
        {LANES.map((l) => (
          <button
            key={l.id}
            type="button"
            aria-current={l.id === lane ? "page" : undefined}
            onClick={() => onLane(l.id)}
          >
            {l.label}
          </button>
        ))}
      </nav>
      <main className="main">
        <header className="main-head">
          <h1>{meta.label}</h1>
          <p>{meta.blurb}</p>
        </header>
        <div className="banner" role="note">
          <strong>Boilerplate.</strong> Alerts script works from repo root.
          Trades and backtest are shells only — not financial advice.
        </div>
        <Panel lane={lane} />
      </main>
    </div>
  );
}
