// Secondary features, opened over the journey: matter portal, identity and admission standards.
import { useRef, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { standardHtml } from "./original-content";
import { anonymousPassportHtml } from "./concise-content";

export function MoreDialogs() {
  return (
    <div className="voyage-actions">
      <Sheet
        label="Explore the matter portal"
        title="Matter portal"
        description="An additional tool for managing matters and shared context. Sample data only."
      >
        <ClientDemo />
      </Sheet>
      <Sheet
        label="Identity and verification"
        title="Identity and verification"
        description="Illustration only · anonymous counsel labels"
      >
        <div className="legacy" dangerouslySetInnerHTML={{ __html: anonymousPassportHtml }} />
      </Sheet>
      <Sheet
        label="Network admission standards"
        title="Network admission standards"
        description="For network law firms, by invitation."
      >
        <div className="legacy" dangerouslySetInnerHTML={{ __html: standardHtml }} />
      </Sheet>
    </div>
  );
}

function Sheet({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="voyage-button">
          {label} <ArrowUpRight size={15} />
        </button>
      </DialogTrigger>
      <DialogContent className="more-dialog">
        <DialogTitle className="more-dialog-title">{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}

const features = [
  ["live", "Live", "Follow your matters", "Track work, deadlines and handovers in real time."],
  ["narrate", "Narrate", "Share an update", "Speak an update. Send it only to the firms you choose."],
  ["find", "Counsel", "Find counsel", "Describe your situation. Reach your counsel or a matched firm."],
  ["upd", "Updates", "See what affects you", "Relevant market changes, ready to discuss with counsel."],
  ["money", "Money", "Manage payments", "View engagement letters, invoices and payments together."],
  ["ctx", "Context", "Control what is shared", "See each firm’s access. Grant or withdraw it by matter."],
];

function ClientDemo() {
  const [view, setView] = useState("live");
  const [full, setFull] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  function show(v: string) {
    setView(v);
    const target = frame.current?.contentWindow;
    if (!target) return;
    target.location.hash = v === "narrate" ? "live" : v;
    if (v === "narrate") {
      const mic = frame.current?.contentDocument?.getElementById("mic");
      mic?.click();
    }
  }
  return (
    <div className="original-demo-section">
      <p className="section-description demo-description">
        Try the demo. All names and figures are sample data. Nothing is sent to anyone.
      </p>
      <div className="original-demo-grid">
        <div className="demo-features">
          {features.map(([id, label, title, text]) => (
            <button
              key={id}
              className={view === id ? "demo-feature active" : "demo-feature"}
              onClick={() => show(id ?? "live")}
              aria-current={view === id ? "true" : undefined}
            >
              <span className="eyebrow">{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
        <div className={full ? "demo-frame-wrap fullscreen" : "demo-frame-wrap"}>
          <div className="demo-frame-heading">
            <span className="status-dot" /> This one works — tap it, scroll it, type in it{" "}
            <button
              onClick={() => setFull(!full)}
              aria-label={full ? "Close full screen demo" : "Open full screen demo"}
            >
              {full ? <X size={18} /> : <Maximize2 size={17} />}
            </button>
          </div>
          <iframe ref={frame} title="LEXHY matter portal demonstration" src="/client-demo.html" />
          <p className="mockup-disclaimer">Matter portal demonstration · sample data throughout</p>
          {full && (
            <button className="button button-outline" onClick={() => setFull(false)}>
              Close demonstration
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
