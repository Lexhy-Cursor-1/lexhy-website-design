// The opening of the "How it works" page, above the walkthrough.
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Scene } from "./journey";
import { Statement } from "./parts";
import { PLACES } from "./timeline";
import { FeatureCatalogue, JudgmentDetails } from "../member-details";

export const guideScenes: Scene[] = [
  {
    label: "How it works",
    place: PLACES.pageHero,
    className: "scene-intro scene-page",
    content: (
      <div className="voyage-intro-copy">
        <p className="voyage-kicker">A closer look · By invitation only</p>
        <h1>How it works</h1>
        <p className="voyage-line">Release 1: scoping calls, networking events, swipes, opt-in geolocation, updates and collaborative workspaces.</p>
        <div className="voyage-actions">
          <Link to="." search={(prev) => prev} hash="walkthrough" className="voyage-button">
            See the walkthrough <ArrowRight size={15} />
          </Link>
          <FeatureCatalogue />
        </div>
      </div>
    ),
  },
  {
    label: "Release 1 features",
    place: PLACES.below,
    className: "scene-release scene-long",
    content: (
      <Statement
        kicker="Release 1 · By invitation"
        title={
          <>
            Top lawyers.
            <br />
            On demand.
          </>
        }
      >
        <p className="voyage-aside">Free 30-minute scoping calls with Lexhy network firms. Curated Circle networking events, member discovery swipes and opt-in geolocation. Latest legal and tax updates and collaborative workspaces. Human expertise supported by AI-enabled operations.</p>
        <p className="voyage-note">Access through independent Lexhy network firms, subject to firm availability. The law firm provides advice.</p>
        <p className="voyage-note">Cadence networking trackers · Planned Release 2. Not part of Release 1.</p>
        <div className="voyage-actions"><JudgmentDetails /></div>
      </Statement>
    ),
  },
];
