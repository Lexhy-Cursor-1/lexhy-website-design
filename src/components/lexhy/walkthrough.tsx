import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Check } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PhoneMockup } from "./phone-mockup";

export const memberSteps = [
  {
    title: "Make yourself at home",
    text: "By invitation only. Choose your plan once invited.",
  },
  { title: "Start with a question", text: "Use private Lexhy AI for general information and read the latest legal and tax updates." },
  { title: "Find the right firm", text: "Pick a topic and country, and see your matched firm." },
  { title: "Top lawyers on demand", text: "Access Lexhy network firms for free 30-minute scoping calls on Microsoft Teams, subject to firm availability." },
  { title: "Keep the important points", text: "Read your call summary and organise documents and context in collaborative workspaces." },
  { title: "Meet your network", text: "Curated Circle networking events, member discovery swipes and opt-in geolocation." },
];
export const firmSteps = [
  {
    title: "By invitation only",
    text: "Invited firms complete private admission.",
  },
  { title: "Set your availability", text: "Set your specialisms and weekly call times." },
  { title: "Accept with one tap", text: "Receive call requests and accept with one tap." },
  {
    title: "Take the conversation further",
    text: "Run a conflict check, take the call on Teams, and share the summary.",
  },
];
export function Walkthrough({
  audience = "members",
  onAudienceChange,
}: {
  audience?: string;
  onAudienceChange: (value: string) => void;
}) {
  const firm = audience === "firms";
  const steps = firm ? firmSteps : memberSteps;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    setReady(true);
    const change = () => {
      if (motion.matches) setPlaying(false);
    };
    motion.addEventListener("change", change);
    return () => motion.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((n) => (n + 1) % steps.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);
  const select = (n: number) => {
    const next = (n + steps.length) % steps.length;
    setActive(next);
    setPlaying(false);
    setAnnouncement(`Step ${next + 1} of ${steps.length}: ${steps[next]?.title ?? ""}`);
  };
  const current = steps[active] ?? steps[0]!;
  // On phones the steps form a sideways rail; keep the current one in view.
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = rail.current;
    const card = list?.querySelectorAll<HTMLElement>(".step-card")[active];
    if (!list || !card || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo?.({ left: card.offsetLeft - list.offsetLeft - 20, behavior: "smooth" });
  }, [active]);
  return (
    <div className="walkthrough" data-testid="walkthrough">
      <Tabs
        value={firm ? "firms" : "members"}
        onValueChange={(v) => {
          setActive(0);
          setAnnouncement("");
          onAudienceChange(v);
        }}
      >
        <TabsList className="walkthrough-tabs" aria-label="Walkthrough audience">
          <TabsTrigger value="members">For members</TabsTrigger>
          <TabsTrigger value="firms">For law firms</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="walkthrough-grid">
        <div className="step-list">
          <div className="step-list-header">
            <p className="eyebrow">
              {firm ? "YOUR FIRM, CONNECTED" : "YOUR MEMBERSHIP, STEP BY STEP"}
            </p>
            <span>{steps.length} simple steps</span>
          </div>
          <div className="step-rail" ref={rail}>
          {steps.map((step, i) => (
            <button
              key={step.title}
              className={active === i ? "step-card selected" : "step-card"}
              onClick={() => select(i)}
              aria-current={active === i ? "step" : undefined}
              aria-label={`Step ${i + 1}: ${step.title}`}
            >
              <span className="step-number">{String(i + 1).padStart(2, "0")}</span>
              <span className="step-copy">
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </span>
              <span className="mini-screen" aria-hidden="true">
                <span />
                <span />
                <span />
                <Check size={11} />
              </span>
            </button>
          ))}
          </div>
        </div>
        <div className="walkthrough-preview" data-step={String(active + 1).padStart(2, "0")}>
          <div className="preview-caption">
            <span className="status-dot" /> A LOOK INSIDE LEXHY
          </div>
          <PhoneMockup step={active} firm={firm} />
          <p className="mockup-disclaimer">Illustration, not an actual app screenshot.</p>
          <div className="walkthrough-controls">
            <button
              className="circle-control"
              onClick={() => select(active - 1)}
              aria-label="Previous step"
            >
              <ArrowLeft size={18} />
            </button>
            <span className="step-counter">
              {String(active + 1).padStart(2, "0")}{" "}
              <span>/ {String(steps.length).padStart(2, "0")}</span>
            </span>
            {ready && (
              <button
                className="circle-control play-control"
                onClick={() => setPlaying(!playing)}
                aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            )}
            <button
              className="circle-control"
              onClick={() => select(active + 1)}
              aria-label="Next step"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="step-progress" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.title} className={i === active ? "is-active" : ""} />
            ))}
          </div>
          <span className="sr-only" aria-live="polite">
            {announcement}
          </span>
          <p className="preview-step-title">{current.title}</p>
        </div>
      </div>
    </div>
  );
}
