// Building blocks shared by the scroll journeys.
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

/** Whether the scene holding a photograph is close enough to the screen to load it. */
export const SceneNear = createContext(true);

/** Counts only while its scene is current; the journey's pause shows the final value. */
export function CountUp({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${value.toFixed(decimals)}${suffix}`;
  useEffect(() => {
    const element = ref.current;
    const scene = element?.closest("[data-scene]");
    const journey = element?.closest(".voyage");
    if (!element || !scene || !journey) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let started = false;
    const update = () => {
      if (preference.matches || journey.classList.contains("is-still")) {
        cancelAnimationFrame(frame);
        element.textContent = final;
        element.dataset["countState"] = "complete";
        return;
      }
      if (started || !scene.classList.contains("is-current")) return;
      started = true;
      const start = performance.now();
      element.dataset["countState"] = "counting";
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        element.textContent = `${prefix}${(value * (1 - (1 - progress) ** 3)).toFixed(decimals)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
        else element.dataset["countState"] = "complete";
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new MutationObserver(update);
    observer.observe(scene, { attributes: true, attributeFilter: ["class"] });
    observer.observe(journey, { attributes: true, attributeFilter: ["class"] });
    preference.addEventListener("change", update);
    update();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); preference.removeEventListener("change", update); };
  }, [value, prefix, suffix, decimals, final]);
  return <span className="voyage-number" aria-label={final}><span ref={ref} aria-hidden="true" data-count-state="ready">{final}</span></span>;
}

export type Picture = { image: string; alt: string; width: number; height: number };

/** A large photograph with a giant name across it, for scenes that slide past. */
export function PictureCard({
  index,
  kicker,
  title,
  line,
  note,
  image,
  alt,
  width,
  height,
  quiet = false,
  children,
}: Picture & { index: number; kicker: string; title: string; line: string; note?: string; quiet?: boolean; children?: ReactNode }) {
  const near = useContext(SceneNear);
  return (
    <article className={quiet ? "voyage-card voyage-card-quiet" : "voyage-card"} data-fit>
      {!quiet && <p className="voyage-kicker">
        <b>(0{index})</b> {kicker}
      </p>}
      {/* SceneNear already limits downloads to the nearby scenes. Native lazy
          loading can defer transformed, off-screen cards until after arrival. */}
      <div className="voyage-photo-frame">
        <img src={near ? image : undefined} alt={alt} width={width} height={height} loading={near ? "eager" : "lazy"} decoding="async" />
        {children}
      </div>
      {!quiet && <h2 data-drift>{title}</h2>}
      {!quiet && <p className="voyage-card-line">{line}</p>}
      {!quiet && note && <p className="voyage-note">{note}</p>}
    </article>
  );
}

/** A giant statement with a few short lines under it. */
export function Statement({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="voyage-statement" data-fit>
      <p className="voyage-kicker">{kicker}</p>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

/** Numbered lines, set large. */
export function Index({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <ol className="voyage-index">
      {items.map(({ title, text }, i) => (
        <li key={title}>
          <b>0{i + 1}</b>
          <div>
            <strong>{title}</strong>
            {text && <span>{text}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
