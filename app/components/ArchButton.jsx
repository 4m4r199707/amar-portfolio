"use client";
import { useEffect, useRef, useState } from "react";
import { architectures } from "../data/profile";

// "View architecture" button + native <dialog> with a staged flow diagram and the three
// key engineering trade-offs. Stages light up one after another and the connectors
// carry moving dots (CSS only; off under prefers-reduced-motion). Esc or the backdrop
// closes it; focus returns to the button.
function Diagram({ a }) {
  return (
    <div className="arch-flow" style={{ "--n": a.stages.length }}>
      {a.stages.map((st, i) => (
        <div key={st.label} className="arch-stage" style={{ "--i": i }}>
          <span className="arch-stage-k">
            <span className="arch-step">{String(i + 1).padStart(2, "0")}</span> {st.label}
          </span>
          <div className="arch-nodes">
            {st.nodes.map((n) => (
              <div key={n.t} className={`arch-node ${n.hot ? "is-hot" : ""}`}>
                <span className="arch-node-t">{n.t}</span>
                {n.s && <span className="arch-node-s">{n.s}</span>}
              </div>
            ))}
          </div>
          {i < a.stages.length - 1 && <span className="arch-link" aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}

export default function ArchButton({ id, name }) {
  const a = architectures[id];
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  if (!a) return null;

  const show = () => {
    setOpen(true);
    ref.current?.showModal();
    document.documentElement.classList.add("no-scroll");
  };
  const hide = () => {
    ref.current?.close();
    document.documentElement.classList.remove("no-scroll");
  };

  return (
    <>
      <button type="button" className="arch-btn" onClick={show} aria-haspopup="dialog">
        <span className="arch-btn-ico" aria-hidden="true">
          <i /><i /><i />
        </span>
        View architecture
      </button>
      <dialog
        ref={ref}
        className="arch-dialog"
        aria-label={`${name} architecture`}
        onClick={(e) => e.target === ref.current && hide()}
        onClose={() => document.documentElement.classList.remove("no-scroll")}
      >
        {open && (
          <div className="arch-inner">
            <div className="arch-head">
              <div>
                <p className="arch-kicker">Architecture</p>
                <h3 className="arch-title">{a.title}</h3>
                <p className="arch-sub">{a.sub}</p>
              </div>
              <button type="button" className="arch-close" onClick={hide} aria-label="Close">
                ✕
              </button>
            </div>
            <Diagram a={a} />
            {a.pipeline && (
              <p className="arch-pipe">
                <span className="dot-live" /> {a.pipeline}
              </p>
            )}
            <div className="arch-trade">
              {a.tradeoffs.map((t, i) => (
                <div key={t.h} className="arch-trade-item" style={{ "--i": i }}>
                  <span className="arch-trade-n">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{t.h}</h4>
                  <p>{t.d}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
