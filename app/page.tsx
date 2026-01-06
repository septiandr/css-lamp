"use client";

import { useEffect, useRef, useState } from "react";
import "./styles.css";

export default function Home() {
  const [on, setOn] = useState<boolean>(false);
  const [pulling, setPulling] = useState<boolean>(false);

  // setTimeout di browser itu number
  const pullTimer = useRef<number | null>(null);

  const pull = () => {
    setPulling(false);
    requestAnimationFrame(() => setPulling(true));

    setOn((v) => !v);

    if (pullTimer.current !== null) window.clearTimeout(pullTimer.current);
    pullTimer.current = window.setTimeout(() => setPulling(false), 520);
  };

  useEffect(() => {
    return () => {
      if (pullTimer.current !== null) window.clearTimeout(pullTimer.current);
    };
  }, []);

  return (
    <div className={`room ${on ? "is-on" : "is-off"}`}>
      <div className="ceiling" />

      <div className="fixture">
        <div className={`cord ${pulling ? "pulling" : ""}`}>
          <button
            type="button"
            className="chainBtn"
            onClick={pull}
            aria-pressed={on}
            aria-label={on ? "Matikan lampu" : "Nyalakan lampu"}
            title="Tarik rantai"
          >
            <span className="chain" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span className="link" key={i} />
              ))}
              <span className="knob" />
            </span>
          </button>
        </div>

        <div className="socket" />
        <div className={`bulb ${on ? "on" : "off"}`}>
          <div className="filament" />
        </div>

        <div className={`glow ${on ? "on" : ""}`} aria-hidden="true" />
        <div className={`cone ${on ? "on" : ""}`} aria-hidden="true" />
      </div>

      <div className="floor" />

      <div className="hint">
        Klik rantai untuk {on ? "mematikan" : "menyalakan"} lampu
      </div>
    </div>
  );
}
