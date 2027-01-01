// The home page, told as one journey. Every section is a scene.
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import teaCeremony from "@/assets/tea-ceremony-pots.webp.asset.json";
import notebook from "@/assets/notebook-detail.webp.asset.json";
import solarPanels from "@/assets/solar-panel-detail.webp.asset.json";
import travel from "@/assets/travel-above-clouds.webp.asset.json";
import golf from "@/assets/golf-ball-detail.webp.asset.json";
import bonsai from "@/assets/bonsai-curation.webp.asset.json";
import mechanism from "@/assets/mechanical-precision.webp.asset.json";
import tennis from "@/assets/tennis-court-detail.webp.asset.json";
import coast from "@/assets/northland-coast.webp.asset.json";
import drafting from "@/assets/drafting-precision.webp.asset.json";
import wind from "@/assets/wind-energy-detail.webp.asset.json";
import australianCoast from "@/assets/australian-shoreline.webp.asset.json";
import jetCabin from "@/assets/private-jet-cabin.webp.asset.json";
import yachtDeck from "@/assets/whitsunday-yacht-deck.webp.asset.json";
import foundingInvitation from "@/assets/founding-invitation.webp.asset.json";
import nearbyMobile from "@/assets/marble-mobile.webp.asset.json";
import callAudio from "@/assets/private-call-detail.webp.asset.json";
import sharedPlanning from "@/assets/shared-planning.webp.asset.json";

import newZealand from "@/assets/milford-heritage.webp.asset.json";
import { MoreDialogs } from "../more-dialogs";
import { FeatureCatalogue, JudgmentDetails } from "../member-details";
import { PhoneMockup } from "../phone-mockup";
import type { Scene } from "./journey";
import { Index, PictureCard, Statement } from "./parts";
import { PLACES } from "./timeline";

const pillars = [
  { title: "Time", line: "Free 30-minute scoping calls with Lexhy network firms.", place: PLACES.right },
  { title: "Curation", line: "Curated Circle networking events and member discovery swipes.", place: PLACES.left },
  { title: "Network", line: "Opt-in geolocation to discover nearby members.", place: PLACES.low },
];

const worlds = [
  { title: "Shared planning", kicker: "", line: "", image: sharedPlanning.url, alt: "Hands arranging coloured notes together around a shared workspace table", width: 900, height: 1200 },
  { title: "Founding invitation", kicker: "", line: "", image: foundingInvitation.url, alt: "Blank invitation card and envelope on a soft neutral surface", width: 900, height: 1200 },
  { title: "Nearby connections", kicker: "", line: "", image: nearbyMobile.url, alt: "Smartphone beside a black journal on a veined marble table", width: 900, height: 1200 },
  { title: "Lawyer-call audio", kicker: "", line: "", image: callAudio.url, alt: "Classic forest-green telephone on a dark leather desk", width: 900, height: 1200 },
  { title: "Private aviation", kicker: "", line: "", image: jetCabin.url, alt: "Unbranded private jet cabin with cream leather seating and natural light", width: 900, height: 1200 },
  { title: "Yacht deck", kicker: "", line: "", image: yachtDeck.url, alt: "Unbranded yacht deck with teak furniture overlooking the Whitsunday waters in Australia", width: 900, height: 1200 },
  { title: "Measured thinking", kicker: "", line: "", image: drafting.url, alt: "Unbranded compass and drafting tools beside graph paper on a pale green surface", width: 900, height: 1200 },
  { title: "Wind energy", kicker: "", line: "", image: wind.url, alt: "Wind turbines above open green fields beneath a soft blue sky", width: 900, height: 1200 },
  { title: "Australian coast", kicker: "", line: "", image: australianCoast.url, alt: "Turquoise waves along a natural Australian shoreline", width: 900, height: 1200 },
  { title: "Considered curation", kicker: "", line: "", image: bonsai.url, alt: "Small bonsai tree in a plain ceramic pot with natural green leaves", width: 900, height: 1200 },
  { title: "Precision", kicker: "", line: "", image: mechanism.url, alt: "Close-up of unbranded silver and gold mechanical gears", width: 900, height: 1200 },
  { title: "Tennis", kicker: "", line: "", image: tennis.url, alt: "Unbranded tennis ball beside geometric lines on a green and clay-coloured court", width: 900, height: 1200 },
  { title: "Northland coast", kicker: "", line: "", image: coast.url, alt: "Aerial view of waves meeting the natural shoreline at Langs Beach in New Zealand", width: 900, height: 1200 },
  { title: "Considered work", kicker: "", line: "", image: notebook.url, alt: "Open notebook and fountain pen in soft natural light", width: 900, height: 1200 },
  { title: "Solar energy", kicker: "", line: "", image: solarPanels.url, alt: "Unbranded solar panels with precise blue geometric cells", width: 900, height: 1200 },
  { title: "Across borders", kicker: "", line: "", image: travel.url, alt: "Unbranded aircraft wing above clouds in a deep blue sky", width: 900, height: 1200 },
  { title: "Golf", kicker: "", line: "", image: golf.url, alt: "Unbranded golf ball on a wooden tee against a dark background", width: 900, height: 1200 },
  {
    title: "Shared tradition",
    kicker: "",
    line: "",
    image: teaCeremony.url,
    alt: "Traditional Chinese clay tea pot and glass tea cups arranged on a woven mat",
    width: 2400,
    height: 3086,
  },
  {
    title: "New Zealand",
    kicker: "",
    line: "",
    image: newZealand.url,
    alt: "Forested cliffs and still waters at Milford Sound in Te Wahipounamu, New Zealand",
    width: 1800,
    height: 1200,
  },
];

function photoPassage(run: string, titles: string[]): Scene[] {
  return worlds.filter(world => titles.includes(world.title))
    .sort((a, b) => titles.indexOf(a.title) - titles.indexOf(b.title))
    .map((world, i): Scene => ({
    label: world.title,
    hideLabel: true,
    place: PLACES.away,
    run,
    content: <PictureCard {...world} index={i + 1} quiet />,
  }));
}

const releaseOne = [
  {
    title: "Circles",
    kicker: "Curated Circles",
    line: "Curated Circle networking events and member discovery swipes. Invitation-only.",
  },
  {
    title: "Nearby",
    kicker: "Members near me",
    line: "Opt-in geolocation to find nearby members. You control location sharing.",
  },
  {
    title: "Ask Lexhy",
    kicker: "Private AI",
    line: "Human expertise supported by AI-enabled operations. Private Lexhy AI, hosted in Singapore.",
  },
  {
    title: "Lawyer calls",
    kicker: "Release 1 · Top lawyers on demand",
    line: "Access top lawyers on demand through Lexhy network firms. Free 30-minute scoping calls on Microsoft Teams, subject to firm availability.",
  },
  {
    title: "Matching",
    kicker: "AI firm matching",
    line: "Match with a Lexhy network firm by topic and country.",
  },
];

const releaseTwo = [
  { title: "Southeast Asian languages", text: "Regional languages with AI Singapore’s SEA-LION." },
  {
    title: "Independent AI safety testing",
    text: "Testing with AI Verify Foundation’s Moonshot toolkit.",
  },
  { title: "AI council", text: "Multiple models cross-check important answers." },
  { title: "Cadence · Planned Release 2", text: "Networking trackers for relationship-building activity. Not part of Release 1." },
  { title: "Stronger member safety", text: "Improved community protections." },
];

const tiers = [
  {
    name: "Standard",
    price: "S$800",
    per: "/ month",
    note: "For other invited members after the first 200 founding members.",
    points: [
      "Curated Circle networking events, swipes & opt-in geolocation",
      "Top lawyers on demand & free 30-minute scoping calls with Lexhy network firms",
      "Latest legal and tax updates & collaborative workspaces",
      "Human expertise supported by AI-enabled operations",
    ],
  },
  {
    name: "Plus",
    price: "+ S$300",
    per: "/ month",
    note: "An add-on to Standard.",
    points: ["Everything in Standard", "60 minutes of calls with network lawyers each week"],
  },
  {
    name: "Founding members",
    price: "S$3,800",
    per: "/ year one",
    note: "Founding-member invitation waitlist now open.",
    points: ["Only 200 founding members will be selected", "S$3,800 for the first year, then S$635 a month thereafter", "Waitlist interest does not guarantee selection. Membership remains by invitation."],
  },
];

const cities = [
  ["Singapore", "Asia/Singapore"],
  ["Kuala Lumpur", "Asia/Kuala_Lumpur"],
  ["Jakarta", "Asia/Jakarta"],
  ["Hong Kong", "Asia/Hong_Kong"],
  ["Auckland", "Pacific/Auckland"],
  ["Dubai", "Asia/Dubai"],
] as const;

function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <ul className="voyage-clocks">
      {cities.map(([city, timeZone]) => {
        const time = now
          ? new Intl.DateTimeFormat("en-GB", {
              timeZone,
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }).format(now)
          : "—:—";
        const hour = Number(time.slice(0, 2));
        return (
          <li key={city}>
            <span>{city}</span>
            <strong>{time}</strong>
            <small>{hour >= 9 && hour < 18 ? "in hours" : "closed"}</small>
          </li>
        );
      })}
    </ul>
  );
}

const opening: Scene = {
  label: "Invite only",
  place: PLACES.openingDoor,
  className: "scene-invite-opening",
  content: (
      <div className="voyage-statement" data-fit>
        <h1>Invite only.</h1>
        <p className="voyage-line">A meeting of minds.</p>
      </div>
  ),
};

export const homeScenes: Scene[] = [
  opening,
  {
    label: "Your network",
    place: PLACES.away,
    className: "scene-centre",
    content: (
      <Statement kicker="Private wealth · Private markets" title="Your network is your currency.">
        <p className="voyage-line">Privately held businesses. Heritage keepers.</p>
        <p className="voyage-aside">The largest generational shift in risk and opportunity.</p>
        <p className="voyage-aside">LEXHY is the network for private market professionals who steward this change across time zones and perspectives, preserving trust, shared values and relationships.</p>
      </Statement>
    ),
  },
  {
    label: "Your judgement",
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="APAC · Legal & tax minds" title="Speed of judgment, your moat.">
        <p className="voyage-line">Latest legal and tax updates. Human expertise supported by AI-enabled operations.</p>
        <p className="voyage-aside">Free 30-minute scoping calls with Lexhy network firms help frame your question. Collaborative workspaces organise documents and shared context.</p>
        <div className="voyage-actions"><JudgmentDetails /></div>
        <p className="voyage-note">Lexhy connects you; the law firm provides advice. You retain the decision.</p>
      </Statement>
    ),
  },
  ...photoPassage("judgement-context", ["Considered work", "Measured thinking", "Considered curation"]),
  ...pillars.map(({ title, line, place }, i): Scene => ({
    label: title,
    place: title === "Curation" ? {
      wide: { ...place.wide, assembly: 8, turn: 0, pitch: 0, labels: 0, focus: -1 },
      tall: { ...place.tall, assembly: 8, turn: 0, pitch: 0, labels: 0, focus: -1 },
    } : place,
    className: `scene-pillar scene-${title === "Curation" ? "clients" : title.toLowerCase()}`,
    content: (
      <>
        <p className="voyage-kicker">Release 1 · 0{i + 1}</p>
        <h2>{title}</h2>
        <p className="voyage-line">{line}</p>
      </>
    ),
  })),
  ...[
    { title: "Updates", line: "Latest legal and tax updates. General information, not personalised advice.", assembly: 4, place: PLACES.right, className: "scene-time" },
    { title: "Workspaces", line: "Collaborative workspaces for documents, context and permissions.", assembly: 5, place: PLACES.left, className: "scene-clients" },
    { title: "Expertise", line: "Human expertise supported by AI-enabled operations.", assembly: 6, place: PLACES.right, className: "scene-time" },
  ].map(({ title, line, assembly, place, className }): Scene => ({
    label: title,
    ...(title === "Workspaces" ? { tone: "paper" as const, hold: 1 } : {}),
    place: title === "Workspaces" ? PLACES.away : {
      wide: { ...place.wide, assembly, yaw: 0, turn: 0, pitch: 0, labels: 0, focus: -1 },
      tall: { ...place.tall, assembly, yaw: 0, turn: 0, pitch: 0, labels: 0, focus: -1 },
    },
    className: title === "Workspaces" ? "scene-workspace" : `scene-pillar ${className}`,
    content: title === "Workspaces" ? (
      <div className="voyage-split" data-fit>
        <div>
          <p className="voyage-kicker">Release 1 · Collaborative workspaces</p>
          <h2>A shared view.<br />A clear next step.</h2>
          <p className="voyage-line">Documents, context and permissions in one workspace.</p>
          <p className="voyage-aside">A project timeline. A shared checklist. A team moving together.</p>
        </div>
        <figure className="voyage-phone">
          <PhoneMockup step={6} />
          <figcaption>Workspace concept · illustrative timeline and sample checklist, not live data</figcaption>
        </figure>
      </div>
    ) : (
      <>
        <p className="voyage-kicker">Release 1 · Member features</p>
        <h2>{title}</h2>
        <p className="voyage-line">{line}</p>
      </>
    ),
  })),
  {
    label: "Local time",
    place: PLACES.under,
    className: "scene-centre",
    content: (
      <Statement kicker="Available across time and geography" title="Human judgment in your local time.">
        <Clocks />
      </Statement>
    ),
  },
  {
    label: "Why Lexhy",
    place: PLACES.away,
    tone: "paper",
    anchors: ["thesis"],
    className: "scene-centre",
    content: (
      <Statement kicker="Release 1 · Member features" title="What membership includes.">
        <Index
          items={[
            { title: "Access to top lawyers on demand. Free 30-minute scoping calls with Lexhy network firms." },
            { title: "Curated Circle networking events, swipes and opt-in geolocation." },
            { title: "Latest legal and tax updates, collaborative workspaces and human expertise supported by AI-enabled operations." },
          ]}
        />
      </Statement>
    ),
  },
  {
    label: "Nearby",
    hold: 1,
    place: PLACES.away,
    tone: "paper",
    className: "scene-nearby",
    content: (
      <div className="voyage-split" data-fit>
        <div>
          <p className="voyage-kicker">Release 1 · Opt-in geolocation</p>
          <h2>
            Meet nearby.
            <br />
            Connect in a Circle.
          </h2>
          <p className="voyage-line">Members and independent network lawyers. Two layers, one map. Opt-in geolocation and member discovery swipes.</p>
          <div className="voyage-actions">
            <Link to="/how-it-works" className="voyage-button">
              See how it works <ArrowRight size={15} />
            </Link>
          </div>
          <p className="voyage-note">
            <ShieldCheck size={15} /> Location sharing is opt-in.
          </p>
        </div>
        <figure className="voyage-phone">
          <PhoneMockup step={5} />
          <figcaption>Airport map concept · sample member and lawyer locations, not live data</figcaption>
        </figure>
      </div>
    ),
  },
  {
    label: "Release 1",
    place: PLACES.below,
    anchors: ["release-1"],
    className: "scene-release",
    content: (
      <Statement kicker="Release 1 · Key feature" title="Access to top lawyers across APAC.">
        <p className="voyage-aside">
          Free 30-minute scoping calls with Lexhy network firms. Curated Circle networking events. Member discovery swipes. Opt-in geolocation. Latest legal and tax updates. Collaborative workspaces. Human expertise supported by AI-enabled operations.
        </p>
        <p className="voyage-note">
          Access through independent Lexhy network firms, subject to firm availability. The law firm provides advice.
        </p>
        <div className="voyage-actions"><FeatureCatalogue label="See the complete feature list" /></div>
      </Statement>
    ),
  },
  ...releaseOne.slice(0, 1).map((feature): Scene => ({
    label: feature.kicker,
    place: PLACES.away,
    className: "scene-centre",
    content: <Statement kicker={feature.kicker} title={feature.title}><p className="voyage-line">{feature.line}</p></Statement>,
  })),
  {
    label: "A closer circle",
    place: PLACES.away,
    className: "scene-centre",
    content: (
      <Statement kicker="Release 1 · Curated Circles" title="Networking events. Member swipes.">
        <p className="voyage-line">Curated Circle networking events and member discovery swipes within the invitation-only community.</p>
        <p className="voyage-note">Illustrative shared interests, not photographs of Lexhy members or organised events.</p>
      </Statement>
    ),
  },
  ...photoPassage("curated-circle-experience", ["Yacht deck", "Shared tradition", "Golf", "Tennis"]),
  ...[
    { label: "Swipe right", title: "A shared interest.", line: "Discover members by interest. Explore location, education and shared connections. Swipe right to show interest.", step: 7 },
    { label: "Mutual match", title: "A meeting of minds.", line: "Shared interests. Mutual interest. A conversation can begin when both members choose to connect.", step: 8 },
  ].map(({ label, title, line, step }): Scene => ({
    label,
    place: PLACES.away,
    tone: "paper",
    className: "scene-networking",
    content: (
      <div className="voyage-split" data-fit>
        <div>
          <p className="voyage-kicker">Release 1 · Member discovery swipes</p>
          <h2>{title}</h2>
          <p className="voyage-line">{line}</p>
          <p className="voyage-aside">Within the invitation-only community.</p>
        </div>
        <figure className="voyage-phone">
          <PhoneMockup step={step} />
          <figcaption>Networking concept · fictional profiles, not live member activity</figcaption>
        </figure>
      </div>
    ),
  })),
  ...releaseOne.slice(1).map((feature): Scene => ({
    label: feature.kicker,
    place: PLACES.away,
    className: "scene-centre",
    content: <Statement kicker={feature.kicker} title={feature.title}><p className="voyage-line">{feature.line}</p></Statement>,
  })),
  ...photoPassage("industry-interest", ["Solar energy", "Precision", "Wind energy"]),
  {
    label: "Membership",
    place: PLACES.aside,
    tone: "paper",
    anchors: ["pricing"],
    className: "scene-membership",
    content: (
      <Statement
        kicker="Founding-member invitations · Waitlist now open"
        title={
          <>
            200 places.
            <br />
            A curated circle.
          </>
        }
      >
        <p className="voyage-line">Only 200 founding members will be selected.</p>
        <p className="voyage-aside">S$3,800 for the first year, then S$635 per month thereafter. Other invited members join at S$800 per month after the first 200.</p>
        <p className="voyage-note">All prices in Singapore dollars. Joining the waitlist does not guarantee an invitation.</p>
      </Statement>
    ),
  },
  ...photoPassage("member-feature-details", ["Founding invitation", "Nearby connections", "Lawyer-call audio", "Shared planning"]),
  ...tiers.map((tier, i): Scene => ({
    label: tier.name,
    place: PLACES.away,
    tone: "paper",
    run: "tiers",
    className: "scene-tier",
    content: (
      <article className={`voyage-tier tier-${i}`} data-fit>
        <p className="voyage-kicker">{tier.name}</p>
        <h2 className="voyage-tier-price">
          {tier.price} <span>{tier.per}</span>
        </h2>
        {tier.note && <p>{tier.note}</p>}
        <ul>
          {tier.points.map((point) => (
            <li key={point}>
              <Check size={16} />
              {point}
            </li>
          ))}
        </ul>
        {i === 2 ? (
          <div className="voyage-actions">
          <a
            className="voyage-button"
            href="mailto:contact@lexhygroup.com?subject=Founding%20member%20waitlist"
          >
            Join the founding waitlist <ArrowUpRight size={15} />
          </a>
          <a
            className="voyage-button"
            href="https://wa.me/6597265330?text=Hello%2C%20I%20would%20like%20to%20join%20the%20Lexhy%20founding-member%20waitlist."
            target="_blank"
            rel="noopener noreferrer"
          >
            Join via WhatsApp <ArrowUpRight size={15} />
          </a>
          </div>
        ) : (
          <Link to="/how-it-works" hash="walkthrough" className="voyage-button">
            Explore {tier.name} <ArrowUpRight size={15} />
          </Link>
        )}
      </article>
    ),
  })),
  {
    label: "For law firms",
    place: PLACES.beside,
    className: "scene-firms",
    content: (
      <Statement
        kicker="For lawyers and law firms"
        title={
          <>
            Independent by design.
            <br />
            Connected by invitation.
          </>
        }
      >
        <p className="voyage-line">A considered network. Your firm remains your own.</p>
        <div className="voyage-actions">
          <Link to="/law-firms" className="voyage-button">
            Explore the network <ArrowUpRight size={15} />
          </Link>
        </div>
      </Statement>
    ),
  },
  {
    label: "Also with Lexhy",
    place: PLACES.away,
    tone: "paper",
    anchors: ["app", "passport", "standard"],
    className: "scene-centre",
    content: (
      <Statement kicker="Also with Lexhy" title="The matter portal.">
        <p className="voyage-line">Manage matters and shared context. Sample data only.</p>
        <MoreDialogs />
      </Statement>
    ),
  },
  ...photoPassage("apac-destinations", ["Private aviation", "Across borders", "Australian coast", "Northland coast", "New Zealand"]),
  {
    label: "Release 2",
    place: PLACES.away,
    anchors: ["coming-soon"],
    className: "scene-centre",
    content: (
      <Statement kicker="Planned Release 2 · Date to be announced" title="Planned for Release 2">
        <Index items={releaseTwo} />
        <p className="voyage-aside">Planned features. Independent testing is not certification.</p>
        <div className="voyage-actions"><FeatureCatalogue label="Compare current and planned features" /></div>
      </Statement>
    ),
  },
  {
    label: "Invitation",
    place: PLACES.end,
    className: "scene-invitation",
    content: (
      <Statement
        kicker="Smarter minds. Sovereign AI."
        title={
          <>
            Strictly by
            <br />
            invitation.
          </>
        }
      >
        <p className="voyage-aside">Founding-member invitation waitlist now open. Only 200 founding members will be selected.</p>
        <div className="voyage-actions">
          <a
            className="voyage-button is-brass"
            href="mailto:contact@lexhygroup.com?subject=Founding%20member%20waitlist"
          >
            Join the founding waitlist <ArrowUpRight size={15} />
          </a>
          <a
            className="voyage-button is-brass"
            href="https://wa.me/6597265330?text=Hello%2C%20I%20would%20like%20to%20join%20the%20Lexhy%20founding-member%20waitlist."
            target="_blank"
            rel="noopener noreferrer"
          >
            Join via WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </Statement>
    ),
  },
];
