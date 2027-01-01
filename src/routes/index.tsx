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
          "An invitation-only network for wealth, finance and investment professionals. You steward business transfer and private markets; LEXHY connects you with peers and independent expertise.",
      },
      { property: "og:title", content: "LEXHY | Your network is your currency." },
      {
        property: "og:description",
        content:
          "You steward business transfer and private markets. Connect with wealth, finance and investment professionals. Smarter minds. Sovereign AI. Strictly by invitation.",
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
