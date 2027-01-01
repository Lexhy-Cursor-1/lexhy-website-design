// The home page, told as one journey. Every section is a scene.
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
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

function contextPassage(group: "readiness" | "jurisdictions" | "substance"): Scene[] {
  const passages = {
    readiness: {
      label: "Legal preparation", kicker: "Wealth transfer · Legal readiness", title: "Intent needs a plan.",
      content: <><p className="voyage-stat"><CountUp value={37} suffix="%" /><span>Have a formal plan covering all their wealth, supported by experts.</span></p><p className="voyage-aside">38% say spouses and 55% say children are only partly aware or unaware of transfer plans. Map assets, ownership and geography; bring the family into the conversation.</p><p className="voyage-note">HSBC · December 2026 · 3,085 current owners globally, not APAC-only. Communication gaps are not measured losses. Survey definition in sources.</p></>,
    },
    jurisdictions: {
      label: "Jurisdiction benchmarks", kicker: "APAC · Inheritance & tax", title: "One region. Different rules.",
      content: <><p className="voyage-stat"><CountUp value={55} suffix="%" /><span>Japan’s top marginal inheritance-tax rate—not a flat estate charge.</span></p><p className="voyage-aside">South Korea: 50% top marginal rate. Taiwan: 20% top estate-tax rate. Deductions, residence and assets matter. Singapore and Hong Kong abolished estate duty; obligations elsewhere may remain.</p><p className="voyage-note">Published tax-authority benchmarks · checked 1 January 2027. Thresholds and caveats in sources.</p></>,
    },
    substance: {
      label: "Family-office substance", kicker: "Singapore · Governance & reporting", title: "Presence is more than an address.",
      content: <><p className="voyage-line">You steward across borders. Local presence and governance matter.</p><p className="voyage-aside">Singapore family offices face notification and reporting obligations. Fund tax incentives have separate staffing, spending and investment conditions.</p><p className="voyage-note">MAS · PwC · OECD. Not Lexhy membership requirements. Detailed rules, dates and thresholds in sources.</p></>,
    },
  };
  const passage = passages[group];
  return [{ label: passage.label, place: PLACES.away, className: "scene-centre scene-long", content: <Statement kicker={passage.kicker} title={passage.title}>{passage.content}<StewardshipEvidence /></Statement> }];
}

const inheritanceScenes: Scene[] = [
  {
    label: "APAC overview", place: PLACES.away, className: "scene-centre scene-long",
    content: <Statement kicker="APAC · Capital, continuity & governance" title="Think in generations.">
      <p className="voyage-line">US$5.8 trillion in estimated family wealth transfer across APAC, 2023–2030.</p>
      <p className="voyage-aside">About 85% of APAC companies are family-owned. Yet only 26% of surveyed Asian family-business respondents have a fully developed succession plan.</p>
      <p className="voyage-aside">In Singapore, 28% of family-business respondents target outside investment or private equity. Ownership, leadership and cross-border reporting belong in the same conversation.</p>
      <p className="voyage-line">You steward business transfer and private markets. LEXHY connects you with peers and independent legal and tax expertise.</p>
      <p className="voyage-note">McKinsey 2024 · Russell Reynolds 2021 · Sun Life 2026 · Deloitte 2025. Different populations and periods; sources below. Local rules vary. No guaranteed outcomes.</p>
      <StewardshipEvidence />
    </Statement>,
  },
  {
    label: "Continuity and lawful structures", place: PLACES.away, className: "scene-centre scene-long",
    content: <Statement kicker="Business continuity · Independent local advice" title="Preserve purpose. Respect rights.">
      <p className="voyage-line">You steward continuity through changes in ownership and leadership.</p>
      <p className="voyage-aside">Bring family intentions and business responsibilities into one view. Structures need local review and respect for family rights.</p>
      <p className="voyage-note">Planning options and historical examples in sources—not guaranteed outcomes. Lexhy connects; independent firms advise.</p>
      <StewardshipEvidence />
    </Statement>,
  },
];

export const homeScenes: Scene[] = [
  opening,
  {
    label: "Your network",
    anchors: ["thesis"],
    place: PLACES.away,
    className: "scene-centre",
    content: (
      <Statement kicker="Private wealth · Private markets" title="Your network is your currency.">
        <p className="voyage-line">For wealth, finance and investment professionals.</p>
        <p className="voyage-stat"><CountUp value={5.8} prefix="US$" suffix=" trillion" decimals={1} /><span>Estimated APAC family wealth transfer, 2023–2030. A generational shift in risk and opportunity.</span></p>
        <p className="voyage-aside">You steward business transfer and private markets. LEXHY connects you across time zones and perspectives as you preserve trust, shared values and relationships.</p>
        <p className="voyage-line">About <CountUp value={85} suffix="%" /> of APAC companies owned by a family group.</p>
        <p className="voyage-note"><a href={stewardshipSources.transfer} target="_blank" rel="noopener noreferrer">McKinsey · 2024 transfer estimate</a> · <a href={stewardshipSources.familyLandscape} target="_blank" rel="noopener noreferrer">Russell Reynolds · 2021 ownership estimate</a></p>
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
      <Statement kicker="Asia · Heritage keepers" title="Legacy is not standing still.">
        <p className="voyage-stat"><CountUp value={2} prefix="~US$" suffix=" trillion" /><span>Almost US$2 trillion in combined revenue from Asia-based firms in the global top 750 family businesses.</span></p>
        <p className="voyage-note">Russell Reynolds · 2021 historical benchmark · over 20% of the ranked cohort</p>
        <p className="voyage-aside">Nishiyama Onsen Keiunkan traces its roots to 705. After 52 generations of family operation, outside leadership took charge in 2017.</p>
        <p className="voyage-aside">Kongō Gumi’s craft dates to 578; its modern company was established in 2006. You steward the next chapter of privately held businesses and their heritage.</p>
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
        <p className="voyage-line">You weigh risk, capital and continuity. Bring current legal and tax context into your judgment.</p>
        <p className="voyage-aside">Latest legal and tax updates. Free 30-minute scoping calls with Lexhy network firms. Collaborative workspaces and human expertise supported by AI-enabled operations.</p>
        <div className="voyage-actions"><JudgmentDetails /></div>
        <p className="voyage-note">Lexhy connects you; the law firm provides advice. You retain the decision.</p>
      </Statement>
    ),
  },
  ...contextPassage("jurisdictions"),
  ...photoPassage("industry-interest", ["Construction", "Manufacturing", "Precision"]),
  ...inheritanceScenes,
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
          <p className="voyage-line">You coordinate the transfer. Keep documents, context and permissions in one workspace.</p>
          <p className="voyage-aside">A project timeline. A shared checklist. Your team moving together.</p>
        </div>
        <figure className="voyage-phone">
          <PhoneMockup step={6} />
          <figcaption>Workspace concept · illustrative timeline and sample checklist, not live data</figcaption>
        </figure>
      </div>
    ),
  },
  ...photoPassage("member-feature-details", ["Nearby connections", "Lawyer-call audio", "Shared workspace"]),
  {
    label: "Succession gap",
    place: PLACES.away,
    tone: "paper",
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Succession · Risk & responsibility" title="Ambition needs participation.">
        <p className="voyage-stat"><CountUp value={26} suffix="%" /><span>Of surveyed Asian family-business respondents have a fully developed succession plan.</span></p>
        <p className="voyage-aside">56% have sought professional legacy-planning advice. Two-thirds say fair inheritance need not mean equal inheritance.</p>
        <p className="voyage-note">Sun Life Asia · October 2026 · surveyed respondents, not all APAC businesses</p>
        <p className="voyage-aside">Separately, DBS finds 79% seek a multi-generational legacy; 43% have not involved successors and 1% say successors lead the plan.</p>
        <p className="voyage-note">DBS 2026 · surveyed family offices across Asia, Europe and the Middle East</p>
        <StewardshipEvidence />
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
  ...photoPassage("curated-circle-experience", ["Yacht deck", "Shared tradition", "Golf"]),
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
  {
    label: "Capital in transition",
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Asia · Private markets" title="Capital grows. Responsibility follows.">
        <p className="voyage-stat"><CountUp value={28} suffix="%" /><span>Of Singapore family-business respondents target outside investment or private equity.</span></p>
        <p className="voyage-note">Deloitte Private · November 2025 · 116 Singapore respondents · intentions, not completed deals</p>
        <p className="voyage-aside">24% seek more non-family management ownership. 15% look to go public; 4% expect to sell the business.</p>
        <p className="voyage-aside">Asian private wealth is projected at US$99 trillion by 2029. PwC projects private markets at 59.5% of APAC asset and wealth management revenues by 2030.</p>
        <p className="voyage-aside">You steward capital through changing ownership. Businesses of interest include construction, manufacturing, precision engineering, energy and infrastructure.</p>
        <StewardshipEvidence />
      </Statement>
    ),
  },
  ...contextPassage("substance"),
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
  ...photoPassage("apac-destinations", ["Private aviation", "Australian coast", "New Zealand"]),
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
