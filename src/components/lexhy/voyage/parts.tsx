// Building blocks shared by the scroll journeys.
import { createContext, useContext, type ReactNode } from "react";

/** Whether the scene holding a photograph is close enough to the screen to load it. */
export const SceneNear = createContext(true);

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
