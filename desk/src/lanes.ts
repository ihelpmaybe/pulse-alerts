export type LaneId = "overview" | "alerts" | "automation" | "trades" | "backtest";

export type Lane = {
  id: LaneId;
  label: string;
  blurb: string;
};

export const LANES: Lane[] = [
  {
    id: "overview",
    label: "Overview",
    blurb: "Kit map — alerts, automation, trades (dry), backtest lab.",
  },
  {
    id: "alerts",
    label: "Alerts",
    blurb: "Telegram / feed watchers you run locally.",
  },
  {
    id: "automation",
    label: "Automation",
    blurb: "Recipes and workflows (n8n and friends).",
  },
  {
    id: "trades",
    label: "Trades",
    blurb: "Plan-only trade ideas. No keys. Nothing sends.",
  },
  {
    id: "backtest",
    label: "Backtest",
    blurb: "Charts and historical sims — wire a lab stack later.",
  },
];
