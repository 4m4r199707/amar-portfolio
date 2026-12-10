"use client";
import { useEffect, useState } from "react";
import { liveApps } from "../data/profile";

// "Live now" cards. Each one pings its app from the visitor's own browser (no-cors fetch:
// we can't read the response, but it resolves only if the server answered) and shows the
// measured round-trip time plus a dot-matrix history of the last pings. Re-checks every
// 30s while the tab is visible. Nothing here is faked: if the app is down, it says so.
const EVERY_MS = 30_000;
const TIMEOUT_MS = 8_000;
const HISTORY = 14;

async function ping(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const t0 = performance.now();
  try {
    await fetch(`${url}/?ping=${Date.now()}`, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
    return Math.round(performance.now() - t0);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function Spark({ history }) {
  const max = Math.max(300, ...history.filter(Boolean));
  const cols = [...Array(HISTORY - history.length).fill(undefined), ...history];
  return (
    <div className="la-spark" aria-hidden="true">
      {cols.map((ms, i) => {
        const level = ms == null ? 0 : Math.max(1, Math.round((ms / max) * 5));
        return (
          <span key={i} className={`la-col ${ms === null ? "is-down" : ""}`}>
            {[5, 4, 3, 2, 1].map((d) => (
              <i key={d} className={d <= level ? "on" : ""} />
            ))}
          </span>
        );
      })}
    </div>
  );
}

function Card({ app }) {
  const [state, setState] = useState({ status: "checking", ms: null, history: [] });

  useEffect(() => {
    let alive = true;
    let timer = 0;
    let count = 0;
    const run = async () => {
      if (document.visibilityState === "visible") {
        const ms = await ping(app.url);
        if (!alive) return;
        setState((s) => ({
          status: ms == null ? "down" : "up",
          ms,
          history: [...s.history, ms].slice(-HISTORY),
        }));
      }
      // First few pings come quickly so the history graph fills in, then every 30s.
      timer = setTimeout(run, ++count < 5 ? 1500 : EVERY_MS);
    };
    run();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [app.url]);

  const host = app.url.replace(/^https?:\/\//, "");
  const label =
    state.status === "checking" ? "Pinging…" : state.status === "up" ? `Online · ${state.ms} ms` : "Unreachable";

  return (
    <a className="la-card" href={app.url} target="_blank" rel="noreferrer">
      <div className="la-top">
        <span className={`la-status is-${state.status}`} role="status">
          <span className="la-dot" /> {label}
        </span>
        <Spark history={state.history} />
      </div>
      <h3 className="la-name">{app.name}</h3>
      <p className="la-what">{app.what}</p>
      <p className="la-detail">{app.detail}</p>
      <div className="tags">
        {app.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="la-foot">
        <span className="la-host">{host}</span>
        <span className="la-access">{app.access} ↗</span>
      </div>
    </a>
  );
}

export default function LiveApps() {
  return (
    <div className="la-grid">
      {liveApps.map((a) => (
        <Card key={a.url} app={a} />
      ))}
    </div>
  );
}
