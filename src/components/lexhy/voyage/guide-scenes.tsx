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
        <p className="voyage-line">From question to connection.</p>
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
    label: "Considered connections",
    place: PLACES.below,
    className: "scene-release scene-long",
    content: (
      <Statement
        kicker="Considered connections"
        title={
          <>
            Technology where it helps.
            <br />
            People where it matters.
          </>
        }
      >
        <p className="voyage-aside">Information starts the conversation. Context and experienced minds help you decide what matters.</p>
        <div className="voyage-actions"><JudgmentDetails /></div>
      </Statement>
    ),
  },
];
