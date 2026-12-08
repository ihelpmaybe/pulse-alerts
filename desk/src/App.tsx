import { useState } from "react";
import type { LaneId } from "./lanes";
import { Shell } from "./ui/Shell";

export function App() {
  const [lane, setLane] = useState<LaneId>("overview");
  return <Shell lane={lane} onLane={setLane} />;
}
