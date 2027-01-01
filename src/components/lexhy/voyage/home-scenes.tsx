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
import sydneyWorkspace from "@/assets/sydney-workspace.webp.asset.json";
import heritageCraft from "@/assets/heritage-craft.webp.asset.json";
import generationalHands from "@/assets/generational-hands.webp.asset.json";
import artistPalette from "@/assets/artist-palette.webp.asset.json";
import construction from "@/assets/construction-framework.webp.asset.json";
import manufacturing from "@/assets/manufacturing-process.webp.asset.json";

import newZealand from "@/assets/milford-heritage.webp.asset.json";
import { MoreDialogs } from "../more-dialogs";
import { FeatureCatalogue, JudgmentDetails } from "../member-details";
import { PhoneMockup } from "../phone-mockup";
import { StewardshipEvidence, stewardshipSources } from "../stewardship-evidence";
import type { Scene } from "./journey";
import { CountUp, Index, PictureCard, Statement } from "./parts";
import { PLACES } from "./timeline";

const worlds = [
  { title: "Construction", kicker: "", line: "", image: construction.url, alt: "Concrete structural framework of a building under construction", width: 900, height: 1200 },
  { title: "Manufacturing", kicker: "", line: "", image: manufacturing.url, alt: "Automated machinery processing rows of metal components", width: 900, height: 1200 },
  { title: "Heritage craftsmanship", kicker: "", line: "", image: heritageCraft.url, alt: "Non-identifiable craftsperson's hands working with a traditional wooden plane", width: 900, height: 1200 },
  { title: "Across generations", kicker: "", line: "", image: generationalHands.url, alt: "Close-up of older and younger hands held together, illustrating connection across generations", width: 900, height: 1200 },
  { title: "Art and creation", kicker: "", line: "", image: artistPalette.url, alt: "Artist's paint palette and brushes with natural colour against a dark background", width: 900, height: 1200 },
  { title: "Shared workspace", kicker: "", line: "", image: sydneyWorkspace.url, alt: "Sunlit modern conference space with white tables and floor-to-ceiling windows overlooking a city skyline and harbour in Sydney, Australia", width: 900, height: 1200 },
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
    content: <PictureCard {...world} index={i + 1} quiet>
      {world.title === "Nearby connections" && (
        <div className="closing-phone-screen" role="img" aria-label="Illustrative phone screen: successful closing, network maintenance and contact list">
          <header>LEXHY <span>EXAMPLE</span></header>
          <div className="closing-phone-status"><Check aria-hidden="true" /><strong>Successful closing</strong><small>Project completed</small></div>
          <section><h3>Network maintenance</h3><p><Check aria-hidden="true" /> Thank-you notes sent</p><p>Next catch-up · 15 Jan</p></section>
          <section><h3>Contact list</h3><p><b>AC</b><span>Alex Chen<small>Private markets · Singapore</small></span></p><p><b>MT</b><span>Maya Tan<small>Golf · Hong Kong</small></span></p><p><b>NL</b><span>Noah Lee<small>Ski · Sydney</small></span></p></section>
          <footer>Fictional contacts &amp; outcome</footer>
        </div>
      )}
    </PictureCard>,
  }));
}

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

type ContextPassage = {
  group: string;
  label: string;
  kicker: string;
  title: string;
  line: string;
  aside: string;
  source: keyof typeof stewardshipSources;
  credit: string;
  value?: number;
  prefix?: string;
  suffix?: string;
};

// Each passage adds a distinct fact, not another summary of member features.
const governanceContext: ContextPassage[] = [
  { group: "readiness", label: "Legal preparation", kicker: "Wealth transfer · Legal readiness", title: "Intent needs a plan.", value: 37, suffix: "%", line: "Have a formal plan covering all their wealth, approved by lawyers.", aside: "HSBC’s global survey of current wealthy business owners reveals a preparation gap—not a measured rate of loss. Start the conversation before the handover.", source: "families", credit: "HSBC Private Bank · December 2026 · 3,085 current owners globally" },
  { group: "communication", label: "Spousal awareness", kicker: "Family governance · Communication", title: "Trust needs shared context.", value: 38, suffix: "%", line: "Say spouses are only partly aware or unaware of wealth-transfer plans.", aside: "A founder’s intention and a family’s understanding are not the same. Clear conversations give shared values a voice.", source: "families", credit: "HSBC · 2026 global owner survey · reported beneficiary awareness" },
  { group: "communication", label: "Successor awareness", kicker: "Next generation · Participation", title: "Bring the next generation in.", value: 55, suffix: "%", line: "Say children are only partly aware or unaware of wealth-transfer plans.", aside: "Discuss purpose, responsibility and expectations. This is a communication finding, not a prediction that an inheritance will fail.", source: "families", credit: "HSBC · 2026 global owner survey · not APAC-only" },
  { group: "mapping", label: "Ownership and geography", kicker: "Cross-border context · Asset mapping", title: "Know what sits where.", line: "Assets. Ownership. Beneficiaries. Geography.", aside: "Map the business and family context before choosing structures. A shared workspace can organise information for independent advisers—not replace their legal or tax assessment.", source: "families", credit: "HSBC Global Families · asset-mapping chapter" },
  { group: "jurisdictions", label: "Japan inheritance", kicker: "Japan · Inheritance benchmark", title: "One region. Different rules.", value: 55, suffix: "%", line: "Japan’s top marginal inheritance-tax rate.", aside: "The highest band applies above ¥600 million in the statutory-share calculation. Deductions and allocation matter; this is not a flat charge on an entire estate.", source: "japanTax", credit: "Japan National Tax Agency · rate table · checked 1 January 2027" },
  { group: "jurisdictions", label: "Korea inheritance", kicker: "South Korea · Inheritance benchmark", title: "A rate is not a tax bill.", value: 50, suffix: "%", line: "South Korea’s top marginal inheritance-tax rate.", aside: "The highest band applies above KRW3 billion of taxable value, with a progressive deduction. Family circumstances and applicable reliefs require local advice.", source: "koreaTax", credit: "Korea National Tax Service · published rate table" },
  { group: "jurisdictions", label: "Taiwan inheritance", kicker: "Taiwan · Estate-tax benchmark", title: "Details change the outcome.", value: 20, suffix: "%", line: "Taiwan’s top estate-tax rate.", aside: "The published bands are 10%, 15% and 20% on net taxable estates after exemptions and deductions. Tax rates do not determine a family’s inheritance rights.", source: "taiwanTax", credit: "Taiwan Ministry of Finance · estate-tax guidance" },
  { group: "jurisdictions", label: "Hub and home", kicker: "Singapore · Hong Kong · Cross-border estates", title: "A hub is not the whole plan.", line: "Estate duty abolished. Cross-border questions remain.", aside: "Singapore removed estate duty for deaths from 15 February 2008; Hong Kong from 11 February 2006. Assets and beneficiaries elsewhere still need jurisdiction-specific review.", source: "singaporeEstate", credit: "IRAS · see Research and heritage sources for Hong Kong IRD" },
  { group: "notification", label: "SFO commencement", kicker: "Singapore · SFO licensing exemption", title: "Operations carry obligations.", value: 14, suffix: " days", line: "To notify MAS after a new SFO commences business under the framework.", aside: "Qualifying single family offices use a conditional licensing exemption. Notification, banking and annual returns belong in the operating calendar—not just the founding documents.", source: "sfoNotice", credit: "MAS commencement-notice form · framework effective 15 June 2026" },
  { group: "notification", label: "SFO transition", kicker: "Singapore · Existing family offices", title: "Make room for the deadline.", line: "15 June 2027 · existing SFO transition deadline.", aside: "MAS allowed a year for existing single family offices to comply with the revised framework. This is a family-office regulatory obligation, not a Lexhy membership condition.", source: "sfoFramework", credit: "MAS · revised SFO framework · June 2026" },
  { group: "capital", label: "Section 13O", kicker: "Singapore · Section 13O SFO funds", title: "Substance starts with assets.", value: 20, prefix: "S$", suffix: " million", line: "Minimum fund AUM in designated investments.", aside: "For SFO fund awards from 1 August 2026: required at application and each financial year end. Not every family asset counts; these are incentive conditions, not a member wealth threshold.", source: "sfoFunds", credit: "PwC · September 2026 summary of MAS FDD Cir 05/2026" },
  { group: "capital", label: "Section 13U", kicker: "Singapore · Section 13U SFO funds", title: "Scale carries responsibility.", value: 50, prefix: "S$", suffix: " million", line: "Minimum fund AUM in designated investments.", aside: "For SFO fund awards from 1 August 2026: required at application and each financial year end. The award’s structure, staffing and operating conditions also matter.", source: "sfoFunds", credit: "PwC · September 2026 · award-specific conditions" },
  { group: "operations", label: "Investment professionals", kicker: "Singapore · SFO staffing", title: "Capital needs capable people.", line: "2 professionals for 13O. 3 for 13U.", aside: "Singapore-tax-resident investment professionals, including at least one non-family member. First-basis-period hiring grace applies as specified for awards from 1 August 2026.", source: "sfoFunds", credit: "PwC · September 2026 · 13O/13U SFO fund conditions" },
  { group: "operations", label: "Local spending", kicker: "Singapore · SFO operating substance", title: "Presence is more than an address.", line: "S$200,000 · S$500,000 · S$1 million annually.", aside: "Local business spending bands: AUM below S$250 million; S$250 million to below S$2 billion; S$2 billion or more. For the specified 13O/13U SFO fund awards—not membership fees.", source: "sfoFunds", credit: "PwC · September 2026 · awards from 1 August 2026" },
  { group: "operations", label: "Capital deployment", kicker: "Singapore · Qualifying investments", title: "Deployment has its own test.", line: "Lower of 10% of designated-investment AUM or S$10 million.", aside: "Eligible categories include approved-exchange listings, qualifying distribution by MAS-licensed institutions and substantive unlisted Singapore businesses. Not a blanket domestic-investment quota; timing and exclusions apply.", source: "sfoFunds", credit: "PwC · September 2026 · refined 13O/13U deployment condition" },
  { group: "transparency", label: "Cross-border transparency", kicker: "Reporting · Amended CRS", title: "Transparency travels too.", line: "Wider digital-finance coverage. First exchanges expected in 2027.", aside: "The amended standard covers specified e-money, central bank digital currencies and indirect crypto investments. Domestic implementation varies; reporting does not imply an automatic audit.", source: "transparency", credit: "OECD · consolidated CRS and exchange timetable in Research and heritage sources" },
];

function contextPassage(group: string): Scene[] {
  return governanceContext.filter(passage => passage.group === group).map(passage => ({
    label: passage.label,
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: <Statement kicker={passage.kicker} title={passage.title}>
      {passage.value !== undefined ? <p className="voyage-stat"><CountUp value={passage.value} prefix={passage.prefix ?? ""} suffix={passage.suffix ?? ""} /><span>{passage.line}</span></p> : <p className="voyage-line">{passage.line}</p>}
      <p className="voyage-aside">{passage.aside}</p>
      <p className="voyage-note"><a href={stewardshipSources[passage.source]} target="_blank" rel="noopener noreferrer">{passage.credit}</a></p>
    </Statement>,
  }));
}

export const homeScenes: Scene[] = [
  opening,
  {
    label: "Your network",
    anchors: ["thesis"],
    place: PLACES.away,
    className: "scene-centre",
    content: (
      <Statement kicker="Private wealth · Private markets" title="Your network is your currency.">
        <p className="voyage-line">Privately held businesses. Heritage keepers.</p>
        <p className="voyage-stat"><CountUp value={5.8} prefix="US$" suffix=" trillion" decimals={1} /><span>Estimated APAC family wealth transfer, 2023–2030. A generational shift in risk and opportunity.</span></p>
        <p className="voyage-aside">LEXHY is the network for private market professionals who steward this change across time zones and perspectives, preserving trust, shared values and relationships.</p>
        <p className="voyage-note"><a href={stewardshipSources.transfer} target="_blank" rel="noopener noreferrer">Source: McKinsey · 2024 estimate</a></p>
      </Statement>
    ),
  },
  ...contextPassage("readiness"),
  ...photoPassage("heritage-stewardship", ["Heritage craftsmanship", "Across generations", "Art and creation"]),
  {
    label: "Enduring stewardship",
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Japan · Heritage keepers" title="Legacy is not standing still.">
        <p className="voyage-stat"><CountUp value={52} /><span>Generations. A new chapter.</span></p>
        <p className="voyage-aside">Nishiyama Onsen Keiunkan traces its roots to 705. After 52 generations of family operation, outside leadership took charge in 2017.</p>
        <p className="voyage-aside">Kongō Gumi’s craft dates to 578; its modern company was established in 2006. Koman traces its roots to 717. Hōshi’s hospitality spans 46 generations.</p>
        <p className="voyage-aside">Stewardship means preserving purpose while adapting how an enterprise is led.</p>
        <StewardshipEvidence />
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
  ...contextPassage("jurisdictions"),
  ...contextPassage("notification"),
  {
    label: "Workspaces",
    tone: "paper",
    hold: 1,
    place: PLACES.away,
    className: "scene-workspace",
    content: (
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
    ),
  },
  {
    label: "Succession gap",
    place: PLACES.away,
    tone: "paper",
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Succession · Risk & responsibility" title="Ambition needs participation.">
        <p className="voyage-stat"><CountUp value={79} suffix="%" /><span>Seek a multi-generational legacy.</span></p>
        <p className="voyage-aside">Yet 43% have not involved the next generation in wealth planning, and just 1% say successors lead the plan.</p>
        <p className="voyage-note">DBS 2026 · surveyed family offices across Asia, Europe and the Middle East</p>
        <p className="voyage-aside">Preparing people matters alongside preparing capital. Shared context, clear responsibilities and early conversations belong in the same journey.</p>
        <StewardshipEvidence />
      </Statement>
    ),
  },
  ...contextPassage("mapping"),
  ...contextPassage("communication"),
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
  ...photoPassage("industry-interest", ["Construction", "Manufacturing", "Precision", "Solar energy", "Wind energy"]),
  ...contextPassage("capital"),
  {
    label: "Capital in transition",
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Asia · Private markets" title="Capital grows. Responsibility follows.">
        <p className="voyage-stat"><CountUp value={99} prefix="US$" suffix=" trillion" /><span>Asian private wealth projected by 2029.</span></p>
        <p className="voyage-note">BCG · UOB Private Bank · NUS Business School · 2025</p>
        <p className="voyage-aside">Private markets rose from 20.3% of APAC asset and wealth management revenues in 2012 to 55.4% in 2024. PwC projects 59.5%—US$99.8 billion—by 2030.</p>
        <p className="voyage-aside">Across Singapore, Hong Kong and the wider region, opportunity calls for informed judgment, governance and trusted relationships.</p>
        <p className="voyage-aside">Businesses of interest: construction, manufacturing and precision engineering, alongside energy and infrastructure.</p>
        <StewardshipEvidence />
      </Statement>
    ),
  },
  ...contextPassage("operations"),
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
            <CountUp value={200} /> places.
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
  ...photoPassage("member-feature-details", ["Founding invitation", "Nearby connections", "Lawyer-call audio", "Shared workspace"]),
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
  ...contextPassage("transparency"),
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
