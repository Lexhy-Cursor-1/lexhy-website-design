// The home page, told as one journey. Every section is a scene.
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import businessConference from "@/assets/business-conference.webp.asset.json";
import singaporeF1 from "@/assets/singapore-grand-prix.webp.asset.json";
import australianOpen from "@/assets/australian-open.webp.asset.json";
import dataCentre from "@/assets/data-centre.webp.asset.json";
import solarEnergy from "@/assets/solar-energy.webp.asset.json";
import hospitality from "@/assets/hospitality.webp.asset.json";
import portInfrastructure from "@/assets/port-infrastructure.webp.asset.json";
import medicalColdChain from "@/assets/medical-cold-chain.webp.asset.json";
import womanGolf from "@/assets/woman-golf-swing.webp.asset.json";
import breakingBread from "@/assets/breaking-bread.webp.asset.json";
import kaiseki from "@/assets/japanese-kaiseki.webp.asset.json";
import dimSum from "@/assets/chinese-dim-sum.webp.asset.json";
import pilatesStudio from "@/assets/luxe-pilates-studio.webp.asset.json";
import golfCourse from "@/assets/coastal-golf-course.webp.asset.json";
import changiAirport from "@/assets/changi-airport.webp.asset.json";
import teaCeremony from "@/assets/tea-ceremony-pots.webp.asset.json";
import hotelConversation from "@/assets/hotel-conversation.webp.asset.json";
import engineers from "@/assets/engineering-together.webp.asset.json";
import singapore from "@/assets/singapore-marina-bay-night.webp.asset.json";
import hands from "@/assets/phone-on-desk.webp.asset.json";
import laptop from "@/assets/laptop-by-window.webp.asset.json";
import library from "@/assets/historic-library-hall.webp.asset.json";
import nationalGallery from "@/assets/national-gallery-singapore.webp.asset.json";
import baliHome from "@/assets/bali-home-view.webp.asset.json";
import galleryAtrium from "@/assets/national-gallery-atrium.webp.asset.json";
import rocket from "@/assets/falcon-launch.webp.asset.json";
import luxuryCar from "@/assets/luxury-car.webp.asset.json";
import privateJet from "@/assets/aviation-runway.webp.asset.json";
import westernLibrary from "@/assets/vienna-library.webp.asset.json";
import orientalLibrary from "@/assets/hangzhou-library.webp.asset.json";
import philanthropy from "@/assets/planting-together.webp.asset.json";
import retreat from "@/assets/kyoto-heritage.webp.asset.json";
import borobudur from "@/assets/borobudur-heritage.webp.asset.json";
import angkor from "@/assets/angkor-heritage.webp.asset.json";
import hoiAn from "@/assets/hoi-an-heritage.webp.asset.json";
import meeting from "@/assets/private-meeting-room.webp.asset.json";
import australia from "@/assets/sydney-opera-heritage.webp.asset.json";
import newZealand from "@/assets/milford-heritage.webp.asset.json";
import fineArt from "@/assets/fine-art-gallery.webp.asset.json";
import children from "@/assets/children-hands-planting.webp.asset.json";
import transformation from "@/assets/technical-design-hands.webp.asset.json";
import growth from "@/assets/young-seedlings.webp.asset.json";
import cycling from "@/assets/cycling-together.webp.asset.json";
import engineering from "@/assets/precision-gears.webp.asset.json";
import prambanan from "@/assets/prambanan-heritage.webp.asset.json";
import climbing from "@/assets/cliff-overhang-climbing.webp.asset.json";
import skiing from "@/assets/skiing-together.webp.asset.json";
import surfing from "@/assets/surfing-wave.webp.asset.json";
import marina from "@/assets/superyacht-marina.webp.asset.json";
import river from "@/assets/singapore-river.webp.asset.json";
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
  {
    title: "Rocket launch", kicker: "", line: "", image: rocket.url,
    alt: "A rocket ascending through bright exhaust and clouds during launch",
    width: 1500, height: 2000,
  },
  {
    title: "Luxury car", kicker: "", line: "", image: luxuryCar.url,
    alt: "A silver luxury saloon parked on an urban street",
    width: 2800, height: 1752,
  },
  {
    title: "Private jet", kicker: "", line: "", image: privateJet.url,
    alt: "A private jet on an airport runway with mountains beyond",
    width: 1800, height: 1200,
  },
  {
    title: "Western library", kicker: "", line: "", image: westernLibrary.url,
    alt: "The ornate painted ceiling and historic interior of the Austrian National Library in Vienna",
    width: 2400, height: 3600,
  },
  {
    title: "Oriental library", kicker: "", line: "", image: orientalLibrary.url,
    alt: "Bookshelves and a traditional circular window in a Hangzhou library in China",
    width: 2400, height: 3200,
  },
  {
    title: "Data centres", kicker: "", line: "", image: dataCentre.url,
    alt: "Server racks and active equipment inside a modern data centre",
    width: 2400, height: 1597,
  },
  {
    title: "Solar energy", kicker: "", line: "", image: solarEnergy.url,
    alt: "An aerial view of a large solar energy farm across a rural landscape",
    width: 2400, height: 1350,
  },
  {
    title: "Hospitality", kicker: "", line: "", image: hospitality.url,
    alt: "Warm illuminated architecture and stone columns in a contemporary Tokyo hotel lobby",
    width: 2400, height: 3600,
  },
  {
    title: "Infrastructure", kicker: "", line: "", image: portInfrastructure.url,
    alt: "Cargo ships and maritime infrastructure in Singapore harbour",
    width: 2400, height: 1537,
  },
  {
    title: "Medical cold chain", kicker: "", line: "", image: medicalColdChain.url,
    alt: "A healthcare worker placing vaccine packages into a medical freezer",
    width: 2400, height: 2006,
  },
  {
    title: "Chinese food", kicker: "", line: "", image: dimSum.url,
    alt: "Chinese dim sum in bamboo steamers arranged on a warm wooden dining table",
    width: 2400, height: 1600,
  },
  {
    title: "Bali home",
    kicker: "",
    line: "",
    image: baliHome.url,
    alt: "A luxury Bali villa with an infinity pool overlooking lush greenery at sunset",
    width: 2800,
    height: 1867,
  },
  {
    title: "Gallery atrium",
    kicker: "",
    line: "",
    image: galleryAtrium.url,
    alt: "The light-filled atrium and glass roof of National Gallery Singapore",
    width: 2800,
    height: 1882,
  },
  {
    title: "Singapore River",
    kicker: "",
    line: "",
    image: river.url,
    alt: "A traditional boat on Singapore River beside historic waterfront buildings and the city skyline",
    width: 1600,
    height: 1200,
  },
  {
    title: "Prambanan",
    kicker: "",
    line: "",
    image: prambanan.url,
    alt: "Ancient carved stone temples at Prambanan in Indonesia, viewed along a central stone path",
    width: 2400,
    height: 1306,
  },
  {
    title: "Shared culture",
    kicker: "",
    line: "",
    image: businessConference.url,
    alt: "Four suited professionals in discussion around a table in a refined contemporary meeting space",
    width: 2800,
    height: 1575,
  },
  {
    title: "Children",
    kicker: "",
    line: "",
    image: children.url,
    alt: "Close-up of a child’s hands planting seeds in soil, with no face shown",
    width: 1800,
    height: 1200,
  },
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
    title: "Singapore Grand Prix",
    kicker: "",
    line: "",
    image: singaporeF1.url,
    alt: "Formula 1 racing car taking a corner at the Singapore Grand Prix",
    width: 2800,
    height: 1805,
  },
  {
    title: "Australian Open",
    kicker: "",
    line: "",
    image: australianOpen.url,
    alt: "Australian Open tennis match in a packed Rod Laver Arena in Melbourne",
    width: 2800,
    height: 2100,
  },
  {
    title: "Breaking bread",
    kicker: "",
    line: "",
    image: breakingBread.url,
    alt: "Close-up of hands gently breaking fresh bread, with no face shown",
    width: 2400,
    height: 1600,
  },
  {
    title: "Kaiseki",
    kicker: "",
    line: "",
    image: kaiseki.url,
    alt: "Japanese kaiseki appetisers arranged in delicate ceramic bowls and dishes on a warm-toned tray",
    width: 2800,
    height: 1867,
  },
  {
    title: "Growth",
    kicker: "",
    line: "",
    image: growth.url,
    alt: "Young green seedlings emerging from rich soil in sunlight",
    width: 1800,
    height: 1058,
  },
  {
    title: "Pilates studio",
    kicker: "",
    line: "",
    image: pilatesStudio.url,
    alt: "Wooden Pilates reformers in a warm ivory studio with sculptural columns and concealed lighting",
    width: 2400,
    height: 1600,
  },
  {
    title: "Airport",
    kicker: "",
    line: "",
    image: changiAirport.url,
    alt: "Jewel Changi Airport’s indoor waterfall beneath a geometric glass roof and lush gardens in Singapore",
    width: 2400,
    height: 3600,
  },
  {
    title: "Golf",
    kicker: "",
    line: "",
    image: golfCourse.url,
    alt: "Manicured golf fairways overlooking the ocean, with palms, a pond and a white clubhouse",
    width: 2400,
    height: 1800,
  },
  {
    title: "Golf together",
    kicker: "",
    line: "",
    image: womanGolf.url,
    alt: "A woman golfer following through on her swing on a tree-lined green course",
    width: 2400,
    height: 3598,
  },
  {
    title: "Business transformation",
    kicker: "",
    line: "",
    image: transformation.url,
    alt: "Hands developing a detailed technical drawing with a pen on architectural plans",
    width: 1800,
    height: 1200,
  },
  {
    title: "Shared ideas",
    kicker: "",
    line: "",
    image: engineers.url,
    alt: "Two engineers discussing a technical drawing and a component together",
    width: 1600,
    height: 1067,
  },
  {
    title: "Engineering",
    kicker: "",
    line: "",
    image: engineering.url,
    alt: "A close view of precisely interlocking metal transmission gears",
    width: 1800,
    height: 2700,
  },
  {
    title: "Private-market setting",
    kicker: "",
    line: "",
    image: meeting.url,
    alt: "A discreet wood-panelled meeting room with a long table and leather chairs",
    width: 1800,
    height: 1200,
  },
  {
    title: "National Gallery Singapore",
    kicker: "",
    line: "",
    image: nationalGallery.url,
    alt: "The neoclassical facade and dome of National Gallery Singapore",
    width: 2800,
    height: 2100,
  },
  {
    title: "Kyoto",
    kicker: "",
    line: "",
    image: retreat.url,
    alt: "Kinkaku-ji pavilion reflected in its garden pond in Kyoto, Japan",
    width: 1800,
    height: 1201,
  },
  {
    title: "Borobudur",
    kicker: "",
    line: "",
    image: borobudur.url,
    alt: "Ancient stone stupas at Borobudur with misty mountains in Java, Indonesia",
    width: 1800,
    height: 1200,
  },
  {
    title: "Angkor",
    kicker: "",
    line: "",
    image: angkor.url,
    alt: "The stone causeway and towers of Angkor Wat in Cambodia",
    width: 1800,
    height: 1200,
  },
  {
    title: "Hoi An",
    kicker: "",
    line: "",
    image: hoiAn.url,
    alt: "Traditional riverside buildings and boats in Hoi An Ancient Town, Vietnam",
    width: 1800,
    height: 1012,
  },
  {
    title: "Philanthropy",
    kicker: "Philanthropy",
    line: "Purpose that connects.",
    image: philanthropy.url,
    alt: "A group of adults planting a young tree together outdoors",
    width: 1800,
    height: 2700,
  },
  {
    title: "Australia",
    kicker: "",
    line: "",
    image: australia.url,
    alt: "The sculptural shells of Sydney Opera House beside the harbour in Australia",
    width: 1800,
    height: 1200,
  },
  {
    title: "Yacht marina",
    kicker: "",
    line: "",
    image: marina.url,
    alt: "A large dark-hulled superyacht with white decks moored beside a marina quay",
    width: 1600,
    height: 1067,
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
  {
    title: "Fine art",
    kicker: "",
    line: "",
    image: fineArt.url,
    alt: "Classical sculpture beneath a glass roof in a light-filled art museum",
    width: 1800,
    height: 1200,
  },
  {
    title: "Bicycles",
    kicker: "",
    line: "",
    image: cycling.url,
    alt: "Friends gathered with bicycles beneath the cliffs of Yosemite Valley",
    width: 1600,
    height: 2399,
  },
  {
    title: "Cliff climbing",
    kicker: "",
    line: "",
    image: climbing.url,
    alt: "A climber gripping an overhanging rock face above a mountain valley",
    width: 1800,
    height: 1233,
  },
  {
    title: "Skiing together",
    kicker: "",
    line: "",
    image: skiing.url,
    alt: "Three skiers carving through powder together on a snowy mountain slope",
    width: 1800,
    height: 1200,
  },
  {
    title: "Surfing",
    kicker: "",
    line: "",
    image: surfing.url,
    alt: "A surfer performing an aerial manoeuvre above a breaking ocean wave",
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
    image: hotelConversation.url,
    alt: "Three professionals reviewing documents in a refined wood-panelled hotel lounge",
    width: 1600,
    height: 1067,
  },
  {
    title: "Nearby",
    kicker: "Members near me",
    line: "Opt-in geolocation to find nearby members. You control location sharing.",
    image: singapore.url,
    alt: "Singapore’s Marina Bay skyline lit at night",
    width: 1400,
    height: 787,
  },
  {
    title: "Ask Lexhy",
    kicker: "Private AI",
    line: "Human expertise supported by AI-enabled operations. Private Lexhy AI, hosted in Singapore.",
    image: hands.url,
    alt: "A hand on a phone resting on a laptop at a wooden desk",
    width: 1400,
    height: 933,
  },
  {
    title: "Lawyer calls",
    kicker: "Release 1 · Top lawyers on demand",
    line: "Access top lawyers on demand through Lexhy network firms. Free 30-minute scoping calls on Microsoft Teams, subject to firm availability.",
    image: laptop.url,
    alt: "An open laptop on a wooden table by a window",
    width: 1067,
    height: 1600,
  },
  {
    title: "Matching",
    kicker: "AI firm matching",
    line: "Match with a Lexhy network firm by topic and country.",
    image: library.url,
    alt: "A long, warmly lit historic library hall",
    width: 1400,
    height: 933,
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
    points: ["Then S$635 a month"],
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
        <p className="voyage-line">Shared interests. A curated circle.</p>
      </Statement>
    ),
  },
  ...photoPassage("network-currency-luxury", ["Philanthropy", "Bali home", "Gallery atrium", "Yacht marina"]),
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
  ...photoPassage("judgement-apac", ["Rocket launch", "Luxury car", "Private jet", "Western library", "Oriental library", "National Gallery Singapore", "Singapore River", "Prambanan", "Kyoto"]),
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
    place: {
      wide: { ...place.wide, assembly, yaw: 0, turn: 0, pitch: 0, labels: 0, focus: -1 },
      tall: { ...place.tall, assembly, yaw: 0, turn: 0, pitch: 0, labels: 0, focus: -1 },
    },
    className: `scene-pillar ${className}`,
    content: (
      <>
        <p className="voyage-kicker">Release 1 · Member features</p>
        <h2>{title}</h2>
        <p className="voyage-line">{line}</p>
      </>
    ),
  })),
  ...photoPassage("performance-growth", ["Children", "Growth"]),
  {
    label: "Local time",
    place: PLACES.under,
    className: "scene-centre",
    content: (
      <Statement kicker="Across your network" title="Local time.">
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
  ...photoPassage("judgement-craft", ["Business transformation", "Shared ideas", "Engineering"]),
  ...photoPassage("airport-connections", ["Airport"]),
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
          <p className="voyage-line">Discover nearby members using opt-in geolocation and member discovery swipes.</p>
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
          <figcaption>Airport example · illustration, not live member data</figcaption>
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
      <Statement kicker="Release 1 · Key feature" title="Top lawyers. On demand.">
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
  ...releaseOne.slice(0, 1).map((feature, i): Scene => ({
    label: feature.kicker,
    place: PLACES.under,
    run: "release",
    content: <PictureCard {...feature} index={i + 1} />,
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
  ...photoPassage("curated-circle-experience", ["Shared culture", "Breaking bread", "Kaiseki", "Chinese food", "Shared tradition", "Singapore Grand Prix", "Australian Open", "Pilates studio", "Golf", "Golf together"]),
  {
    label: "Shared beginnings",
    place: PLACES.away,
    className: "scene-centre scene-long",
    content: (
      <Statement kicker="Shared traditions" title="Small hands. New possibilities.">
        <p className="voyage-line">Zhuazhou. A first birthday, symbolic objects and a family’s hopes for the future.</p>
        <p className="voyage-note">A Chinese cultural tradition, not a prediction of a child’s career.</p>
      </Statement>
    ),
  },
  ...releaseOne.slice(1).map((feature, i): Scene => ({
    label: feature.kicker,
    place: PLACES.under,
    run: "release",
    content: <PictureCard {...feature} index={i + 2} />,
  })),
  {
    label: "Membership",
    place: PLACES.aside,
    tone: "paper",
    anchors: ["pricing"],
    className: "scene-membership",
    content: (
      <Statement
        kicker="Membership"
        title={
          <>
            A place in
            <br />
            the network.
          </>
        }
      >
        <p className="voyage-line">One circle. By invitation.</p>
        <p className="voyage-aside">For invited members only. All prices in Singapore dollars.</p>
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
          <a
            className="voyage-button"
            href="mailto:contact@lexhygroup.com?subject=Founding%20membership"
          >
            Discuss your invitation <ArrowUpRight size={15} />
          </a>
        ) : (
          <Link to="/how-it-works" hash="walkthrough" className="voyage-button">
            Explore {tier.name} <ArrowUpRight size={15} />
          </Link>
        )}
      </article>
    ),
  })),
  ...photoPassage("network-as-capital-opportunity", ["Private-market setting", "Data centres", "Solar energy", "Hospitality", "Infrastructure", "Medical cold chain", "Fine art"]),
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
  ...photoPassage("shared-cycling", ["Bicycles"]),
  ...photoPassage("apac-destinations", ["Borobudur", "Angkor", "Hoi An", "Australia", "New Zealand"]),
  ...photoPassage("release-two-pursuits", ["Cliff climbing", "Surfing", "Skiing together"]),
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
        <div className="voyage-actions">
          <a
            className="voyage-button is-brass"
            href="mailto:contact@lexhygroup.com?subject=Invitation%20to%20Lexhy"
          >
            Discuss your invitation <ArrowUpRight size={15} />
          </a>
        </div>
      </Statement>
    ),
  },
];
