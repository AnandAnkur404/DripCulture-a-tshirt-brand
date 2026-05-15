import { useEffect, useState } from "react";

// Set drop to 7 days from initial mount (persisted per session)
const DROP_KEY = "drip_next_drop";

function getNextDropTs() {
  const cached = localStorage.getItem(DROP_KEY);
  if (cached) {
    const ts = parseInt(cached, 10);
    if (ts > Date.now()) return ts;
  }
  const ts = Date.now() + 7 * 24 * 60 * 60 * 1000;
  localStorage.setItem(DROP_KEY, String(ts));
  return ts;
}

export default function DropCountdown({ className = "" }) {
  const [target] = useState(getNextDropTs);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  let diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24)); diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
  const mins = Math.floor(diff / 60000); diff -= mins * 60000;
  const secs = Math.floor(diff / 1000);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className={`inline-flex items-stretch font-mono ${className}`} data-testid="drop-countdown">
      {[
        { v: pad(days), l: "DAYS" },
        { v: pad(hours), l: "HRS" },
        { v: pad(mins), l: "MIN" },
        { v: pad(secs), l: "SEC" },
      ].map((b, i) => (
        <div key={i} className={`px-3 sm:px-4 py-2 ${i !== 0 ? "border-l border-white/20" : ""}`}>
          <p className="text-2xl sm:text-3xl leading-none tabular-nums" data-testid={`countdown-${b.l.toLowerCase()}`}>{b.v}</p>
          <p className="text-[9px] uppercase tracking-widest text-white/50 mt-1">{b.l}</p>
        </div>
      ))}
    </div>
  );
}
