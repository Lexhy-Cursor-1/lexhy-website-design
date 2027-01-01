import { createFileRoute } from "@tanstack/react-router";
import { firmScenes } from "@/components/lexhy/voyage/firm-scenes";
import { Journey } from "@/components/lexhy/voyage/journey";

export const Route = createFileRoute("/law-firms")({
  head: () => ({
    meta: [
      { title: "For law firms | LEXHY" },
      {
        name: "description",
        content:
          "Independent by design. Connected by invitation. Explore the Lexhy network for established lawyers and independent firms.",
      },
      { property: "og:title", content: "For law firms | LEXHY" },
      {
        property: "og:description",
        content: "A considered network for independent law firms across Asia-Pacific.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LawFirms,
});

function LawFirms() {
  return (
    <main>
      <Journey scenes={firmScenes} label="Lexhy for law firms" />
    </main>
  );
}
