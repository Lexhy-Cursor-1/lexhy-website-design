import { createFileRoute } from "@tanstack/react-router";
import { homeScenes } from "@/components/lexhy/voyage/home-scenes";
import { Journey } from "@/components/lexhy/voyage/journey";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LEXHY | Your network is your currency." },
      {
        name: "description",
        content:
          "An invitation-only relationship network for private wealth and private markets. Curated Circles, carefully chosen and cultivated over time.",
      },
      { property: "og:title", content: "LEXHY | Your network is your currency." },
      {
        property: "og:description",
        content:
          "Time. Curation. Network. A circle cultivated with care. Smarter minds. Sovereign AI. Strictly by invitation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <main>
      <Journey scenes={homeScenes} label="The Lexhy journey" />
    </main>
  );
}
