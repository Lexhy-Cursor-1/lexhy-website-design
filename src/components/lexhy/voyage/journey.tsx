import { Pause, Play } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { LexhyMark } from "../brand";
import type { NetworkScene } from "./network-scene";
import { SceneNear } from "./parts";
import { buildPoses, clamp01, PLACES, poseAt, smooth, type Placement } from "./timeline";

export type Scene = {
  /** short name shown in the status line */
  label: string;
  /** Let editorial photographs speak without visible category captions. */
  hideLabel?: boolean;
  place: Placement;
  tone?: "paper";
  /** full-screen photograph behind this scene */
  photo?: { src: string; position?: string };
  /** neighbouring scenes with the same run slide past sideways */
  run?: string;
  /** ids that header and footer links jump to */
  anchors?: string[];
  className?: string;
  content: ReactNode;
};

/** Photographs load only for scenes this close to the one on screen: a phone
 * cannot hold every full-size photograph of a long journey in memory at once. */
const PHOTO_REACH = 2;

const nodeNames = ["Curated members", "Nearby connections", "Legal & tax minds", "Sovereign AI"];

/** A pinned full-screen stage: scrolling travels through the scenes. */
export function Journey({ scenes, label }: { scenes: Scene[]; label: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef({ active: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0, speed: 0 });
  const [motion, setMotion] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [near, setNear] = useState(0);
  const still = reduced || !motion;
  const last = scenes.length - 1;

  const { runs, papers } = useMemo(() => {
    const runs: Record<string, [number, number]> = {};
    const papers: [number, number][] = [];
    scenes.forEach((scene, i) => {
      if (scene.run) runs[scene.run] = [runs[scene.run]?.[0] ?? i, i];
      if (scene.tone === "paper") {
        const block = papers[papers.length - 1];
        if (block && block[1] === i - 1) block[1] = i;
        else papers.push([i, i]);
      }
    });
    return { runs, papers };
  }, [scenes]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const voyage = root.current;
    const view = stage.current;
    const surface = canvas.current;
    if (!voyage || !view || !surface) return;

    const all = <T extends HTMLElement>(selector: string) =>
      Array.from(view.querySelectorAll<T>(selector));
    const blocks = all<HTMLElement>("[data-scene]");
    const labels = all<HTMLElement>("[data-node]");
    const sheets = all<HTMLElement>("[data-paper]");
    const photos = all<HTMLElement>("[data-photo]");
    const fits = all<HTMLElement>("[data-fit]");
    const counter = view.querySelector<HTMLElement>(".voyage-count");
    const progress = view.querySelector<HTMLElement>(".voyage-progress i");
    const tone = document.documentElement.dataset;
    const wide = buildPoses(
      scenes.map((scene) => scene.place),
      false,
    );
    const tall = buildPoses(
      scenes.map((scene) => scene.place),
      true,
    );

    let network: NetworkScene | null = null;
    let disposed = false;
    let frame = 0;
    let visible = true;
    let current = 0;
    let target = 0;
    let previous = 0;
    let clock = 0;
    let shownScene = -1;

    const readScroll = () => {
      const bounds = voyage.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - view.clientHeight);
      target = still ? 0 : clamp01(-bounds.top / travel) * last;
      if (still || bounds.bottom < 90) tone["voyageTone"] = "past";
      else if (tone["voyageTone"] === "past") delete tone["voyageTone"];
    };

    // Shrink a scene's words and cards when a short screen cannot hold them.
    const fit = () => {
      fits.forEach((element) => {
        element.style.removeProperty("zoom");
        const block = element.closest<HTMLElement>("[data-scene]");
        if (still || !block) return;
        const style = window.getComputedStyle(block);
        const room =
          block.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
        const height = Math.max(element.offsetHeight, element.scrollHeight);
        if (height > room) element.style.setProperty("zoom", Math.max(0.55, room / height).toFixed(3));
      });
    };

    const paint = () => {
      const s = current;
      const portrait = view.clientWidth / Math.max(1, view.clientHeight) < 0.9;
      const pose = poseAt(portrait ? tall : wide, s);
      // Short phones: a smaller, higher network keeps clear of the words.
      if (portrait && view.clientHeight < 740) {
        pose.s *= 0.76;
        pose.y += 0.28 * clamp01(1 - s);
      }
      const activeScene = scenes[Math.round(s)];
      if (activeScene?.place === PLACES.openingDoor) {
        pose.assembly = 0;
        pose.connections = 0;
        pose.gate = 0.45 + 0.55 * clamp01(s / 0.5);
      }
      const belowWords = activeScene?.place === PLACES.below;
      if (portrait && belowWords) {
        pose.s *= 0.75;
        pose.y -= 0.5;
      }

      if (!still) {
        blocks.forEach((block) => {
          const index = Number(block.dataset["scene"]);
          const distance = index - s;
          const run = runs[block.dataset["run"] ?? ""];
          let opacity: number;
          if (run) {
            const presence =
              (run[0] === 0 ? 1 : smooth(clamp01((s - (run[0] - 0.65)) / 0.45))) *
              (run[1] === last ? 1 : 1 - smooth(clamp01((s - (run[1] + 0.3)) / 0.4)));
            const shift = distance * (portrait ? 92 : 62);
            const turn = Math.max(-1, Math.min(1, distance)) * -26;
            opacity =
              Math.abs(distance) > 1.6
                ? 0
                : presence * (1 - clamp01((Math.abs(distance) - 0.75) / 0.75) * 0.9);
            block.style.transform = `translate3d(${shift.toFixed(2)}vw, 0, ${(-Math.min(1, Math.abs(distance)) * 180).toFixed(0)}px) rotateY(${turn.toFixed(2)}deg)`;
            block.style.zIndex = String(20 - Math.min(19, Math.round(Math.abs(distance) * 4)));
            block.classList.toggle("is-current", Math.abs(distance) < 0.5 && opacity > 0.6);
            const heading = block.querySelector<HTMLElement>("[data-drift]");
            if (heading) heading.style.transform = `translate3d(${(distance * 18).toFixed(2)}vw, 0, 0)`;
          } else {
            opacity = smooth(1 - clamp01((Math.abs(distance) - 0.2) / 0.32));
            block.style.transform = `translate3d(0, ${(distance * 70).toFixed(1)}px, 0)`;
            block.classList.toggle("is-current", opacity > 0.6);
          }
          block.style.opacity = opacity.toFixed(3);
        });

        // Paper pages slide over the dark stage on a diagonal, then slide away.
        let onPaper = false;
        sheets.forEach((sheet) => {
          const [first = 0, end = 0] = (sheet.dataset["paper"] ?? "").split("-").map(Number);
          const enter = first === 0 ? 1 : smooth(clamp01((s - (first - 0.75)) / 0.55));
          const leave = end === last ? 0 : smooth(clamp01((s - (end + 0.28)) / 0.55));
          const top = 135 - enter * 185;
          const bottom = 200 - leave * 265;
          sheet.style.clipPath = `polygon(0 ${top}%, 100% ${top + 40}%, 100% ${bottom + 40}%, 0 ${bottom}%)`;
          if (enter > 0.72 && leave < 0.28) onPaper = true;
        });
        // Photographs open out from the middle of the screen.
        photos.forEach((photo) => {
          const index = Number(photo.dataset["photo"]);
          const enter = index === 0 ? 1 : smooth(clamp01((s - (index - 0.7)) / 0.6));
          const leave = index === last ? 0 : smooth(clamp01((s - (index + 0.3)) / 0.5));
          const open = enter * (1 - leave);
          photo.style.opacity = clamp01(open * 4).toFixed(3);
          photo.style.clipPath = `inset(${(1 - open) * 36}% ${(1 - open) * 30}% round ${(1 - open) * 8}px)`;
        });

        view.dataset["tone"] = onPaper ? "paper" : "stage";
        if (tone["voyageTone"] !== "past") {
          if (onPaper) tone["voyageTone"] = "paper";
          else delete tone["voyageTone"];
        }
        const scene = Math.round(s);
        if (scene !== shownScene) {
          shownScene = scene;
          setNear(scene);
        }
        if (counter)
          counter.textContent = `(${String(scene + 1).padStart(2, "0")}) ${scenes[scene]?.hideLabel ? "" : scenes[scene]?.label ?? ""}`;
        if (progress) progress.style.transform = `translateY(${(s / Math.max(1, last)) * 500}%)`;
        voyage.dataset["sceneProgress"] = (s / Math.max(1, last)).toFixed(3);
      }

      // Give statement scenes a separate lower visual area, including while
      // their words are moving. The network must never cover a reading target.
      let networkTop = 0;
      if (!still && belowWords) {
        const block = blocks[Math.round(s)];
        const words = block?.querySelector<HTMLElement>("[data-fit]");
        if (words) networkTop = Math.max(0, words.getBoundingClientRect().bottom - view.getBoundingClientRect().top + 16);
      }
      surface.style.clipPath = `inset(${networkTop.toFixed(1)}px 0 0)`;

      if (!network) return;
      const points = network.render(pose, clock, drag.current.yaw, drag.current.pitch);
      const labelled = still ? 1 : pose.labels;
      points.forEach((point, i) => {
        const name = labels[i];
        if (!name) return;
        const shown = pose.focus === -1 || pose.focus === 4 || pose.focus === i;
        name.style.opacity = (shown ? labelled : 0).toFixed(3);
        const half = name.offsetWidth / 2;
        const x = Math.min(view.clientWidth - half - 8, Math.max(half + 8, point.x));
        name.style.transform = `translate3d(${(x - half).toFixed(1)}px, ${(point.y + 20).toFixed(1)}px, 0)`;
      });
      voyage.dataset["sceneReady"] = "true";
    };

    const tick = (time: number) => {
      const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 1 / 60;
      previous = time;
      clock += dt;
      current += (target - current) * (1 - Math.exp(-6 * dt));
      if (Math.abs(target - current) < 0.0005) current = target;
      const hold = drag.current;
      if (!hold.active) {
        hold.yaw += hold.speed * dt;
        hold.speed *= Math.exp(-3 * dt);
        hold.yaw *= Math.exp(-0.7 * dt);
        hold.pitch *= Math.exp(-2 * dt);
      }
      paint();
      frame = visible && !still ? window.requestAnimationFrame(tick) : 0;
      if (!frame) previous = 0;
    };
    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    const onScroll = () => {
      readScroll();
      wake();
    };
    const resize = () => {
      network?.resize(surface.clientWidth, surface.clientHeight);
      fit();
      onScroll();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(view);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) wake();
    });
    watcher.observe(voyage);
    window.addEventListener("scroll", onScroll, { passive: true });
    void document.fonts?.ready.then(() => {
      if (!disposed) fit();
    });
    readScroll();
    current = target;
    wake();

    import("./network-scene")
      .then(({ createNetworkScene }) => {
        if (disposed) return;
        network = createNetworkScene(surface);
        resize();
      })
      .catch((error) => {
        console.error(error);
        voyage.dataset["webgl"] = "off";
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      sizes.disconnect();
      watcher.disconnect();
      network?.dispose();
      delete tone["voyageTone"];
      delete voyage.dataset["sceneProgress"];
      delete voyage.dataset["sceneReady"];
      surface.style.removeProperty("clip-path");
      [...blocks, ...labels, ...sheets, ...photos, ...fits].forEach((element) =>
        element.removeAttribute("style"),
      );
      blocks.forEach((block) => {
        block.classList.remove("is-current");
        block.querySelector("[data-drift]")?.removeAttribute("style");
      });
      delete view.dataset["tone"];
    };
  }, [still, scenes, runs, last]);

  const startDrag = (event: PointerEvent<HTMLCanvasElement>) => {
    // Finger gestures belong to native page scrolling, never logo rotation.
    if (event.pointerType === "touch") return;
    const hold = drag.current;
    hold.active = true;
    hold.lastX = event.clientX;
    hold.lastY = event.clientY;
    hold.speed = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLCanvasElement>) => {
    const hold = drag.current;
    if (!hold.active) return;
    const dx = (event.clientX - hold.lastX) * 0.01;
    hold.yaw += dx;
    hold.speed = dx * 30;
    hold.pitch = Math.max(-0.5, Math.min(0.5, hold.pitch + (event.clientY - hold.lastY) * 0.004));
    hold.lastX = event.clientX;
    hold.lastY = event.clientY;
  };
  const endDrag = () => {
    drag.current.active = false;
  };

  // Keyboard users can tab to a link in any scene; bring that scene into view.
  const reveal = (index: number) => (event: FocusEvent<HTMLElement>) => {
    const voyage = root.current;
    const view = stage.current;
    if (still || !voyage || !view || !event.target.matches(":focus-visible")) return;
    const travel = voyage.offsetHeight - view.clientHeight;
    const top = voyage.offsetTop + (index / Math.max(1, last)) * travel;
    if (Math.abs(window.scrollY - top) > view.clientHeight * 0.4) window.scrollTo({ top });
  };

  const toggleMotion = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setMotion(!motion);
  };

  return (
    <section
      ref={root}
      className={still ? "voyage is-still" : "voyage"}
      style={{ "--steps": last } as CSSProperties}
      aria-label={label}
    >
      {!still &&
        scenes.flatMap((scene, i) =>
          (scene.anchors ?? []).map((id) => (
            <span
              key={id}
              id={id}
              className="voyage-anchor"
              style={{ top: `calc(${i} * var(--per))` }}
            />
          )),
        )}
      <div ref={stage} className="voyage-stage">
        {papers.map(([first, end]) => (
          <div
            className="voyage-paper"
            data-paper={`${first}-${end}`}
            aria-hidden="true"
            key={first}
          />
        ))}
        {scenes.map((scene, i) =>
          scene.photo ? (
            <div className="voyage-photo" data-photo={i} aria-hidden="true" key={scene.label}>
              <img
                src={!still && Math.abs(i - near) <= PHOTO_REACH ? scene.photo.src : undefined}
                alt=""
                decoding="async"
                style={{ objectPosition: scene.photo.position }}
                loading={!still && Math.abs(i - near) <= PHOTO_REACH ? "eager" : "lazy"}
              />
            </div>
          ) : null,
        )}
        <canvas
          ref={canvas}
          className="voyage-canvas"
          aria-hidden="true"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        />
        <div className="voyage-fallback" aria-hidden="true">
          <LexhyMark />
        </div>
        <div className="voyage-labels" aria-hidden="true">
          {nodeNames.map((name) => (
            <span data-node key={name}>
              {name}
            </span>
          ))}
        </div>

        <div className="voyage-scenes">
          {scenes.map((scene, i) => (
            <div
              className={[
                "voyage-scene",
                scene.className,
                scene.tone === "paper" ? "tone-paper" : "",
                scene.run ? "is-card" : "",
                scene.place === PLACES.below ? "scene-above-network" : "",
                i === 0 ? "is-first is-current" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              data-scene={i}
              data-run={scene.run}
              onFocus={reveal(i)}
              key={scene.label}
            >
              {still &&
                scene.anchors?.map((id) => <span key={id} id={id} className="voyage-anchor" />)}
              {still && scene.photo && (
                <img className="voyage-still-photo" src={scene.photo.src} alt="" loading="lazy" />
              )}
              <SceneNear.Provider value={still || Math.abs(i - near) <= PHOTO_REACH}>
                {scene.content}
              </SceneNear.Provider>
            </div>
          ))}
        </div>

        <div className="voyage-hud">
          <span className="voyage-count">(01) {scenes[0]?.label}</span>
          <span className="voyage-hint">Scroll to travel · drag to turn</span>
          <button type="button" onClick={toggleMotion} disabled={reduced} aria-pressed={still}>
            {still ? <Play size={11} /> : <Pause size={11} />}
            {reduced ? "Reduced motion" : still ? "Play motion" : "Pause motion"}
          </button>
        </div>
        <div className="voyage-progress" aria-hidden="true">
          <i />
        </div>
      </div>
    </section>
  );
}
