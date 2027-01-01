import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const groups = [
  {
    title: "Release 1",
    note: "The current member offering · strictly by invitation",
    items: [
      ["Access to top lawyers on demand · Key feature", "Connect with independent Lexhy network firms by topic and country, subject to firm availability. Free 30-minute scoping calls help frame your question. The law firm provides any legal advice."],
      ["Curated Circles", "Small, invitation-only groups around shared interests and values."],
      ["Opt-in geolocation · Nearby members", "Find nearby members on a dark-green globe. Location sharing and visibility are opt-in."],
      ["Private Lexhy AI", "Singapore-hosted AI for general legal and market information, not legal advice."],
      ["Network lawyer calls", "Speak with vetted independent network lawyers on Microsoft Teams. The law firm provides the advice."],
      ["Topic and country matching", "Connect with a network firm suited to the subject and jurisdiction of your question."],
      ["Human expertise + AI-enabled operations", "Independent network firms bring human legal and tax expertise. Lexhy’s AI supports information and operational coordination behind the scenes; it does not replace professional judgment or provide legal advice."],
      ["Free 30-minute scoping calls", "A free 30-minute scoping call with a Lexhy network firm to frame your question and discuss the scope of any further work. The independent firm provides any legal advice; no ongoing free advice is implied."],
      ["Curated Circle networking events", "Considered networking events around shared interests and values within invitation-only Curated Circles. Sporting and cultural photographs do not promise tickets or event access."],
      ["Member discovery swipes", "Swipe through potential connections within the curated community, alongside opt-in nearby-member discovery."],
      ["Latest legal and tax updates", "Relevant legal and tax developments to inform questions and conversations with independent network firms. General information, not personalised advice."],
      ["Collaborative workspaces", "Shared spaces for members and instructed network firms to organise context, documents and collaboration, with permissions controlling access."],
    ],
  },
  {
    title: "Release 2 · Planned",
    note: "Not part of Release 1 · launch date to be announced",
    items: [
      ["Southeast Asian languages", "Regional language support with AI Singapore’s SEA-LION."],
      ["Independent AI safety testing", "Testing with AI Verify Foundation’s Moonshot toolkit. Planned testing is not certification."],
      ["Multi-model AI council", "Different models cross-check important answers. Agreement is not a guarantee of correctness."],
      ["Cadence · Networking trackers · Planned Release 2", "A networking fitness tracker for dealmakers to follow their relationship-building activity."],
      ["Stronger member safety", "Improved community protections."],
    ],
  },
  {
    title: "Matter portal · Secondary tools",
    note: "Interactive illustration only · sample data, not a connected member service",
    items: [
      ["Live matters", "Illustrates work, deadlines and handovers in one view."],
      ["Narrated updates", "Illustrates spoken updates shared with chosen counsel."],
      ["Counsel", "Illustrates reaching counsel or a matched firm from a description of your situation."],
      ["Relevant updates", "Illustrates market changes to discuss with counsel."],
      ["Engagements and payments", "Illustrates engagement letters, invoices and payments together."],
      ["Shared context and permissions", "Illustrates matter-specific access and granting or withdrawing permission."],
      ["Identity and verification", "An anonymous illustration of verification and reliance records; each firm retains its own obligations."],
    ],
  },
];

export function FeatureCatalogue({ label = "View all features" }: { label?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="voyage-button">{label} <ArrowUpRight size={15} /></button>
      </DialogTrigger>
      <DialogContent className="more-dialog member-details">
        <DialogTitle className="more-dialog-title">The full member feature list</DialogTitle>
        <DialogDescription>Current offering, planned features and sample demonstrations—clearly separated. Membership is by invitation only.</DialogDescription>
        {groups.map(group => (
          <section className="member-detail-group" key={group.title}>
            <h3>{group.title}</h3>
            <p className="member-detail-note">{group.note}</p>
            <dl className="member-feature-list">
              {group.items.map(([title, text]) => (
                <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </section>
        ))}
        <section className="member-detail-group">
          <h3>Options for invited members</h3>
          <p className="member-detail-note">Founding-member invitation waitlist now open. Only 200 founding members will be selected. Joining the waitlist does not guarantee an invitation.</p>
          <dl className="member-feature-list">
            <div><dt>Standard · S$800/month</dt><dd>For other invited members after the first 200 founding members. Free 30-minute scoping calls with Lexhy network firms; Curated Circle networking events, swipes and opt-in geolocation; latest legal and tax updates; collaborative workspaces; human expertise supported by AI-enabled operations.</dd></div>
            <div><dt>Plus · extra S$300/month</dt><dd>An add-on to Standard, including 60 minutes with network lawyers each week.</dd></div>
            <div><dt>Founding members · S$3,800 year one</dt><dd>Limited to 200 selected founding members. S$3,800 for the first year, then S$635/month thereafter. All prices are in Singapore dollars; paying does not grant admission.</dd></div>
          </dl>
        </section>
        <p className="member-detail-note">Curated Circle networking events are distinct from the sporting and cultural photographs, which do not promise tickets, travel benefits or partner access. LEXHY is a technology company, not a law firm; it does not practise law or provide legal advice.</p>
      </DialogContent>
    </Dialog>
  );
}

export function JudgmentDetails() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="voyage-button">Why judgment is your moat <ArrowUpRight size={15} /></button>
      </DialogTrigger>
      <DialogContent className="more-dialog member-details judgment-details">
        <DialogTitle className="more-dialog-title">Speed of judgment, your moat.</DialogTitle>
        <DialogDescription>More information is not the same as a better decision. Your advantage is knowing what matters, what to question and when to act.</DialogDescription>
        <section className="member-detail-group">
          <h3>Information → Context → Judgment</h3>
          <dl className="member-feature-list">
            <div><dt>Information surfaces signals.</dt><dd>A market update, an AI response or a nearby connection can reveal a question worth asking. None is a decision on its own.</dd></div>
            <div><dt>Context makes them relevant.</dt><dd>Your objectives, relationships, jurisdiction and appetite for risk determine which signals matter—and which can wait.</dd></div>
            <div><dt>Judgment weighs the consequences.</dt><dd>Experienced minds challenge assumptions, consider trade-offs and recognise when specialist advice is needed. You retain the decision; instructed firms remain responsible for their advice.</dd></div>
          </dl>
        </section>
        <section className="member-detail-group">
          <h3>How the features support that advantage</h3>
          <dl className="member-feature-list">
            <div><dt>A wider view</dt><dd>Curated Circles and opt-in nearby connections create opportunities to exchange perspectives—not guaranteed introductions or outcomes.</dd></div>
            <div><dt>A better-framed question</dt><dd>Private AI helps explore general information before a conversation. Check sources, dates and assumptions rather than treating a fluent answer as advice.</dd></div>
            <div><dt>A human challenge</dt><dd>Topic and country matching, plus network lawyer calls, connect your question with independent legal expertise. Local rules and consequences still require professional judgment.</dd></div>
            <div><dt>Continuity, not repetition</dt><dd>The secondary matter-portal demo illustrates how permissions and shared context could support a better-informed handover. It is not evidence of measured member results.</dd></div>
          </dl>
        </section>
        <aside className="judgment-example">
          <p className="eyebrow">Illustrative decision · not a member case</p>
          <h3>A cross-border opportunity appears.</h3>
          <p>AI helps frame the questions. A Circle offers another perspective. A matched law firm considers the local legal implications. You weigh the opportunity against your objectives before deciding whether to proceed.</p>
          <strong>The moat is not having more answers. It is judging which answer to rely on.</strong>
        </aside>
        <p className="member-detail-note">This explains the intended value of the features, not measured performance. AI council and safety testing are planned Release 2 features, not current safeguards or guarantees. LEXHY does not practise law or provide legal advice.</p>
      </DialogContent>
    </Dialog>
  );
}