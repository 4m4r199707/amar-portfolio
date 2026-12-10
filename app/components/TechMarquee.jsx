import { techMarquee, techIconSrc } from "../data/profile";

// Two endless rows of tech logos scrolling in opposite directions (pure CSS).
// Each row is rendered twice back-to-back so the -50% translate loops seamlessly.
// Pauses on hover; under prefers-reduced-motion it becomes a static wrapped list.
function Item({ name, icon }) {
  return (
    <span className="tm-item">
      {icon ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={techIconSrc(icon)} alt="" width="22" height="22" loading="lazy" />
      ) : (
        <span className="tm-glyph" aria-hidden="true">✦</span>
      )}
      {name}
    </span>
  );
}

export default function TechMarquee() {
  return (
    <div className="tm" aria-label="Technologies I work with">
      {techMarquee.map((row, r) => (
        <div key={r} className={`tm-row ${r % 2 ? "tm-rev" : ""}`}>
          <div className="tm-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="tm-set" aria-hidden={copy === 1 ? "true" : undefined}>
                {row.map((t) => (
                  <Item key={t.name} {...t} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
