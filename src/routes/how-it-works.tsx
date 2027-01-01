import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Walkthrough } from "@/components/lexhy/walkthrough";
import { guideScenes } from "@/components/lexhy/voyage/guide-scenes";
import { Journey } from "@/components/lexhy/voyage/journey";
import night from "@/assets/donner-lake-night.webp.asset.json";
export const Route = createFileRoute("/how-it-works")({
  validateSearch: (search: Record<string, unknown>): { audience?: string } =>
    search["audience"] === "firms" ? { audience: "firms" } : {},
  head: () => ({
    meta: [
      { title: "How it works | LEXHY" },
      {
        name: "description",
        content:
          "From your first question to a considered conversation. See how Lexhy works for members and network law firms.",
      },
      { property: "og:title", content: "How it works | LEXHY" },
      {
        property: "og:description",
        content: "A simple walkthrough for members and network law firms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});
function HowItWorks() {
  const { audience } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <main>
      <Journey scenes={guideScenes} label="How Lexhy works" />
      <section id="walkthrough" className="walk-stage">
        <div className="container">
          <p className="eyebrow">
            {audience === "firms"
              ? "For law firms · By invitation only"
              : "For members · By invitation only"}
          </p>
          <h2 className="walk-title">Step inside.</h2>
          <Walkthrough
            key={audience ?? "members"}
            audience={audience ?? "members"}
            onAudienceChange={(value) => {
              void navigate({
                to: ".",
                search: value === "firms" ? { audience: "firms" } : {},
                replace: true,
                resetScroll: false,
              });
            }}
          />
        </div>
      </section>
      <section className="walk-end">
        <img src={night.url} alt="" width={1800} height={1201} loading="lazy" />
        <div className="container">
          <h2>
            Strictly by
            <br />
            invitation.
          </h2>
          {audience === "firms" ? (
            <a className="voyage-button is-brass" href="mailto:contact@lexhygroup.com">
              Talk to Lexhy <ArrowUpRight size={16} />
            </a>
          ) : (
            <Link to="/" hash="pricing" className="voyage-button is-brass">
              Explore membership <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
