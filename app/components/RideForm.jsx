"use client";
import { useState } from "react";

// Posts to /api/ride on the VM (server/ride-notify), which forwards it to Amar on Telegram.
// Same-origin in production; in `npm run dev` there is no endpoint, so submit shows an error.
const ENDPOINT = "/api/ride";

export default function RideForm() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await r.json().catch(() => ({}));
      if (!r.ok || !body.ok) throw new Error(body.error || "Something went wrong, please try again.");
      form.reset();
      setState("sent");
    } catch (err) {
      setError(err.message || "Something went wrong, please try again.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="ride-done" role="status">
        <span className="dot-live" /> Request sent — I&apos;ll get back to you soon. Ride safe!
      </div>
    );
  }

  return (
    <form className="ride-form" onSubmit={onSubmit}>
      <label>
        <span>Your name</span>
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <label>
        <span>How to reach you</span>
        <input name="contact" required minLength={3} maxLength={120} placeholder="Phone / Insta / email" />
      </label>
      <label className="ride-wide">
        <span>Ride idea</span>
        <input name="plan" maxLength={160} placeholder="e.g. Sunday sunrise run to Nandi Hills" />
      </label>
      <label className="ride-wide">
        <span>Anything else</span>
        <textarea name="message" rows={3} maxLength={1000} placeholder="Your bike, dates, how far you want to go…" />
      </label>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input className="ride-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="ride-foot ride-wide">
        <button type="submit" className="btn btn-solid" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send ride request"}
        </button>
        <span className="ride-note">Goes straight to my Telegram. Nothing is stored on the site.</span>
      </div>
      {state === "error" && (
        <p className="ride-error ride-wide" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
