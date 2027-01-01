import {
  MessageCircle,
  ArrowUpRight,
  Check,
  Video,
  Globe2,
  Users,
  ShieldCheck,
  CalendarDays,
  Network,
  MapPin,
  ArrowRight,
  Scale,
} from "lucide-react";
import { LexhyMark } from "./brand";

const exampleInterests = ["Ski", "Golf", "Private markets", "Predictive markets"];

function NetworkProfileDetails() {
  return (
    <div className="network-details">
      <p><MapPin size={11} /> Location · Singapore</p>
      <p>Education · MBA, Finance</p>
      <div className="network-location-map" aria-label="Singapore location map concept · sample connections">
        <Globe2 size={64} strokeWidth={0.8} aria-hidden="true" />
        <span className="network-map-person">AC</span>
        <span className="network-map-person">MT</span>
        <span className="network-map-person">NL</span>
        <small>Singapore · opt-in visibility</small>
      </div>
      <strong>Connected members</strong>
      <p>Maya Tan · Noah Lee</p>
      <small>Fictional education, locations and connections.</small>
    </div>
  );
}

export function PhoneMockup({ step = 0, firm = false }: { step?: number; firm?: boolean }) {
  const titles = firm
    ? ["Your invitation", "Your availability", "Call requests", "A considered call"]
    : [
        "Your membership",
        "Ask Lexhy",
        "Your matched firm",
        "Join your call",
        "Your call summary",
        "Nearby members and lawyers",
        "Shared workspace",
        "Swipe right",
        "A mutual match",
      ];
  return (
    <div
      className="mock-phone"
      aria-label={`${firm ? "Law firm" : "Member"} phone illustration: ${titles[step] ?? titles[0]}`}
      role="img"
    >
      <div className="phone-island" />
      <div className="phone-status">
        <span>9:41</span>
        <span>▮▮▮ ▰</span>
      </div>
      <div className="phone-brand">
        <LexhyMark />
        <span>LEXHY</span>
        <span className="phone-avatar">{firm ? "LF" : "JL"}</span>
      </div>
      <div className="phone-content" key={`${firm}-${step}`}>
        <p className="phone-eyebrow">{firm ? "THE NETWORK" : "YOUR LEXHY"}</p>
        <h4>{titles[step] ?? titles[0]}</h4>
        {firm ? (
          <>
            <div className="mock-feature">
              <span className="icon-box">
                {step === 0 ? (
                  <ShieldCheck size={25} />
                ) : step === 1 ? (
                  <CalendarDays size={25} />
                ) : step === 2 ? (
                  <Network size={25} />
                ) : (
                  <Video size={25} />
                )}
              </span>
              <strong>
                {
                  [
                    "By invitation only",
                    "Make time for members",
                    "A new connection",
                    "Conflict check complete",
                  ][step]
                }
              </strong>
              <p>
                {
                  [
                    "Private admission process",
                    "Corporate · Singapore",
                    "Corporate advice · Singapore",
                    "Ready to join on Teams",
                  ][step]
                }
              </p>
            </div>
            <div className="mock-row">
              <span>
                {step === 1
                  ? "Tuesday, 10:00–12:00"
                  : step === 2
                    ? "Call request"
                    : "Network profile"}
              </span>
              <Check size={15} />
            </div>
            <div className="mock-row">
              <span>
                {step === 1
                  ? "Thursday, 14:00–16:00"
                  : step === 3
                    ? "Share call summary"
                    : "Professional details"}
              </span>
              <Check size={15} />
            </div>
            <div className="phone-primary">
              {
                [
                  "Review your invitation",
                  "Save availability",
                  "Accept request",
                  "Join on Microsoft Teams",
                ][step]
              }
              <ArrowUpRight size={14} />
            </div>
          </>
        ) : step === 0 ? (
          <>
            <p className="phone-copy">For invited members.</p>
            <div className="mock-plan">
              <span>Standard</span>
              <strong>
                S$800 <small>/ month</small>
              </strong>
              <Check size={15} />
            </div>
            <div className="mock-plan selected">
              <span>Plus</span>
              <strong>
                + S$300 <small>/ month</small>
              </strong>
              <Check size={15} />
            </div>
            <p className="phone-fine">Plus: 60 minutes with network lawyers each week.</p>
            <div className="phone-primary">
              Review your invitation <ArrowUpRight size={14} />
            </div>
          </>
        ) : step === 1 ? (
          <>
            <div className="chat-question">
              What should I consider before expanding into Singapore?
            </div>
            <div className="chat-answer">
              <MessageCircle size={17} />
              <p>Start with your business structure, local requirements and the people you need.</p>
              <span>General information, not legal advice.</span>
            </div>
            <div className="mock-input">
              Ask your next question <ArrowUpRight size={15} />
            </div>
          </>
        ) : step === 2 ? (
          <>
            <div className="mock-row">
              <span>Topic</span>
              <strong>Corporate</strong>
            </div>
            <div className="mock-row">
              <span>Country</span>
              <strong>Singapore</strong>
            </div>
            <div className="mock-feature">
              <span className="icon-box">
                <Network size={24} />
              </span>
              <strong>Your network firm</strong>
              <p>Matched to your topic and country</p>
              <span className="match-label">
                <Check size={12} /> Vetted Lexhy network
              </span>
            </div>
            <div className="phone-primary">
              View firm <ArrowUpRight size={14} />
            </div>
          </>
        ) : step === 3 ? (
          <>
            <div className="mock-feature call-feature">
              <div className="call-avatar">LF</div>
              <strong>Your network lawyer</strong>
              <p>Ready when you are.</p>
              <span className="match-label">
                <Video size={12} /> MICROSOFT TEAMS
              </span>
            </div>
            <div className="phone-primary">
              Call now <Video size={15} />
            </div>
            <p className="phone-fine">Join directly from your phone.</p>
          </>
        ) : step === 4 ? (
          <>
            <div className="mock-feature">
              <span className="icon-box">
                <Check size={24} />
              </span>
              <strong>Your call, summarised</strong>
              <p>Keep the important points in one place.</p>
            </div>
            {["Key points discussed", "Agreed next steps", "Documents to review"].map((t) => (
              <div className="mock-row" key={t}>
                <Check size={14} />
                <span>{t}</span>
              </div>
            ))}
            <div className="phone-primary">
              Read summary <ArrowUpRight size={14} />
            </div>
          </>
        ) : step === 7 ? (
          <>
            <p className="phone-copy">Discover members by shared interests.</p>
            <div className="network-profile">
              <span className="network-initials">AC</span>
              <strong>Alex Chen</strong>
              <div className="network-interests">{exampleInterests.map(interest => <span key={interest}>{interest}</span>)}</div>
              <NetworkProfileDetails />
              <span className="network-swipe-stamp">INTERESTED <ArrowRight size={14} /></span>
            </div>
            <div className="network-swipe-direction">Swipe right <ArrowRight size={24} /></div>
            <p className="phone-fine">Show interest in connecting.</p>
            <p className="phone-fine">Fictional profile · illustrative screen.</p>
          </>
        ) : step === 8 ? (
          <>
            <div className="network-match">
              <div className="network-match-people"><span className="network-initials">JL</span><span className="network-initials">AC</span></div>
              <span className="match-label"><Check size={14} /> MUTUAL INTEREST</span>
              <strong>You and Alex matched.</strong>
              <p>A shared interest.<br />A new conversation.</p>
              <div className="network-interests">{exampleInterests.map(interest => <span key={interest}>{interest}</span>)}</div>
              <NetworkProfileDetails />
            </div>
            <div className="phone-primary">Start a conversation <MessageCircle size={14} /></div>
            <p className="phone-fine">Both members have shown interest.</p>
            <p className="phone-fine">Fictional match · illustrative screen.</p>
          </>
        ) : step === 6 ? (
          <>
            <p className="phone-copy">APAC expansion · example project</p>
            <div className="workspace-timeline">
              <strong>Project timeline</strong>
              <div className="workspace-weeks"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div>
              {[
                { name: "Scope", start: 1, end: 3 },
                { name: "Review", start: 2, end: 4 },
                { name: "Next steps", start: 3, end: 5 },
              ].map(task => (
                <div className="workspace-task" key={task.name}>
                  <span>{task.name}</span>
                  <div className="workspace-track"><i style={{ gridColumn: `${task.start} / ${task.end}` }} /></div>
                </div>
              ))}
            </div>
            <div className="workspace-checklist">
              <strong>Shared checklist</strong>
              {[
                { name: "Agree project scope", owner: "Member", done: true },
                { name: "Share documents", owner: "Team", done: true },
                { name: "Review key questions", owner: "Network firm", done: false },
                { name: "Confirm next steps", owner: "Together", done: false },
              ].map(task => (
                <div className="workspace-check" key={task.name}>
                  <span className={`workspace-box${task.done ? " is-done" : ""}`}>{task.done && <Check size={10} />}</span>
                  <span><span>{task.name}</span><small>{task.owner}</small></span>
                </div>
              ))}
            </div>
            <p className="phone-fine">Illustrative screen · sample tasks only.</p>
          </>
        ) : (
          <>
            <div className="mock-row">
              <MapPin size={17} />
              <span>Changi Airport · Singapore</span>
            </div>
            <div className="mock-globe" aria-label="Overlaid member and lawyer geolocation map · sample locations">
              <Globe2 size={150} strokeWidth={0.65} aria-hidden="true" />
              <div className="geo-layer" data-testid="member-map-layer" aria-label="Member locations · illustrative">
                <span className="geo-marker geo-member" style={{ left: "36%", top: "30%" }}><Users size={12} /></span>
                <span className="geo-marker geo-member" style={{ left: "60%", top: "43%" }}><Users size={12} /></span>
                <span className="geo-marker geo-member" style={{ left: "45%", top: "67%" }}><Users size={12} /></span>
              </div>
              <div className="geo-layer" data-testid="lawyer-map-layer" aria-label="Independent network lawyer locations · illustrative">
                <span className="geo-marker geo-lawyer" style={{ left: "47%", top: "39%" }}><Scale size={12} /></span>
                <span className="geo-marker geo-lawyer" style={{ left: "64%", top: "61%" }}><Scale size={12} /></span>
              </div>
              <span className="geo-map-caption">ONE MAP · TWO NETWORKS</span>
            </div>
            <div className="geo-legend">
              <span><i className="geo-member"><Users size={11} /></i> Members</span>
              <span><i className="geo-lawyer"><Scale size={11} /></i> Lawyers</span>
            </div>
            <div className="mock-row">
              <Users size={17} />
              <span>Curated Circles</span>
              <ArrowUpRight size={13} />
            </div>
            <p className="phone-fine">Opt-in visibility · members and independent network lawyers.</p>
            <p className="phone-fine">Sample locations · not live data or availability.</p>
            <div className="phone-primary">
              Explore your community <ArrowUpRight size={14} />
            </div>
          </>
        )}
      </div>
      <div className="phone-bottom">
        <MessageCircle size={16} />
        <Network size={16} />
        <Users size={16} />
        <span className="mini-profile" />
      </div>
      <div className="home-indicator" />
    </div>
  );
}
