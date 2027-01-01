// The law firm page as a journey.
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import library from "@/assets/historic-library-hall.webp.asset.json";
import singapore from "@/assets/singapore-marina-bay-night.webp.asset.json";
import laptop from "@/assets/laptop-by-window.webp.asset.json";
import night from "@/assets/donner-lake-night.webp.asset.json";
import type { Scene } from "./journey";
import { Index, PictureCard, Statement } from "./parts";
import { PLACES } from "./timeline";

const pillars = [
  {
    title: "Selected",
    kicker: "Selected practitioners",
    line: "Experienced firms, admitted against defined standards. By invitation only.",
    image: library.url,
    alt: "A long, warmly lit historic library hall",
    width: 1400,
    height: 933,
  },
  {
    title: "Reach",
    kicker: "Cross-border reach",
    line: "Work with selected counsel when clients need cross-border support.",
    image: singapore.url,
    alt: "Singapore’s Marina Bay skyline lit at night",
    width: 1400,
    height: 787,
  },
  {
    title: "Continuity",
    kicker: "Shared continuity",
    line: "Keep client context across matters, subject to permissions and professional duties.",
    image: laptop.url,
    alt: "An open laptop on a wooden table by a window",
    width: 1067,
    height: 1600,
  },
];

export const firmScenes: Scene[] = [
  {
    label: "For law firms",
    place: PLACES.pageHero,
    className: "scene-intro scene-page",
    content: (
      <div className="voyage-intro-copy">
        <p className="voyage-kicker">For lawyers and law firms · By invitation</p>
        <h1>Independent by design. Connected by invitation.</h1>
        <p className="voyage-line">Your identity, clients and independence remain yours.</p>
      </div>
    ),
  },
  {
    label: "A considered network",
    place: PLACES.below,
    className: "scene-release scene-long",
    content: (
      <Statement
        kicker="A considered network"
        title="Built for enduring client relationships across borders."
      >
        <p className="voyage-line">
          An invitation-only network for established, AI-fluent firms across Asia-Pacific.
        </p>
      </Statement>
    ),
  },
  ...pillars.map((pillar, i): Scene => ({
    label: pillar.kicker,
    place: PLACES.under,
    run: "pillars",
    content: <PictureCard {...pillar} index={i + 1} />,
  })),
  {
    label: "What Lexhy brings",
    place: PLACES.away,
    tone: "paper",
    className: "scene-centre",
    content: (
      <Statement kicker="Your firm, connected" title="What LEXHY brings">
        <Index
          items={[
            {
              title: "Cross-border relationships.",
              text: "Connections with selected firms and experienced practitioners in other Asia-Pacific jurisdictions.",
            },
            {
              title: "Shared infrastructure.",
              text: "Technology and operational support for onboarding, referrals and collaboration between firms.",
            },
            {
              title: "Continuity for clients.",
              text: "Relevant context can move with an instructed matter, subject to appropriate permissions and controls.",
            },
          ]}
        />
      </Statement>
    ),
  },
  {
    label: "Independence",
    place: PLACES.away,
    className: "scene-centre",
    content: (
      <Statement kicker="Your practice" title="Independence remains absolute">
        <Index
          items={[
            {
              title: "LEXHY is a technology company, not a law firm.",
              text: "It does not practise law or provide legal advice.",
            },
            {
              title: "Your firm remains independent.",
              text: "It retains its clients, identity, licences and legal practice.",
            },
            {
              title: "Your firm remains responsible.",
              text: "Each member firm stands behind its advice, legal work and professional and regulatory obligations.",
            },
          ]}
        />
      </Statement>
    ),
  },
  {
    label: "Private introductions",
    place: PLACES.end,
    photo: { src: night.url, position: "68% center" },
    className: "scene-invitation scene-introductions",
    content: (
      <Statement kicker="Private introductions" title="We are extending a limited number of invitations.">
        <p className="voyage-line">
          Received an introduction? Email us to discuss your invitation privately.
        </p>
        <div className="voyage-actions">
          <a className="voyage-button is-brass" href="mailto:contact@lexhygroup.com">
            Email contact@lexhygroup.com <ArrowUpRight size={15} />
          </a>
          <Link
            to="/how-it-works"
            search={{ audience: "firms" }}
            hash="walkthrough"
            className="voyage-link"
          >
            See the law firm walkthrough <ArrowRight size={14} />
          </Link>
        </div>
        <p className="voyage-aside">Participation requires private admission and agreed terms.</p>
      </Statement>
    ),
  },
];
