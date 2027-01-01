import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const stewardshipSources = {
  transfer: "https://www.mckinsey.com/industries/financial-services/our-insights/asia-pacifics-family-office-boom-opportunity-knocks",
  wealth: "https://www.bcg.com/publications/2025/singapore-the-asia-generational-wealth-report",
  markets: "https://www.pwc.com.au/industry/asset-management/assets/pwc-asset-and-wealth-management-revolution-asia-pacific.pdf",
  succession: "https://www.dbs.com/newsroom/Families_aim_to_pass_wealth_down_to_future_generations_yet_43pct_have_not_involved_the_next_gen_in_planning_DBS",
  readiness: "https://www.juliusbaer.com/fileadmin/publications/julius-baer-family-barometer-2026.pdf",
  kongo: "https://www.kongogumi.co.jp/profile.html",
  transition: "https://www.takamatsu-const.co.jp/news/detail-9422/",
  keiunkan: "https://www.juliusbaer.com/en/insights/wealth-insights/family/the-oldest-family-businesses-and-why-they-lasted/",
  koman: "https://resv.kinosaki-spa.gr.jp/koman/",
  hoshi: "https://www.henokiens.com/content.php?id=51&id_membre=26&lg=en",
};

const evidence = [
  { title: "The scale of the handover", items: [
    { title: "US$5.8 trillion · estimated transfer, 2023–2030", text: "McKinsey’s September 2024 analysis estimates intergenerational wealth transfer among APAC HNW and UHNW families. This is a period estimate, not an annual flow or a Lexhy result.", url: stewardshipSources.transfer },
    { title: "US$99 trillion · projected Asian private wealth by 2029", text: "BCG, UOB Private Bank and NUS Business School’s 2025 report projects roughly a quarter of global private wealth. This is a stock of wealth, not the amount being transferred.", url: stewardshipSources.wealth },
    { title: "20.3% → 55.4% → 59.5% · private-market revenue share", text: "PwC’s June 2026 report: share of APAC asset and wealth management revenues in 2012, 2024 and projected 2030, respectively. Projected 2030 private-market revenues: US$99.8 billion. Includes management fees and carried interest; excludes hedge funds. Revenue share is not asset allocation or investment return.", url: stewardshipSources.markets },
  ] },
  { title: "The succession gap", items: [
    { title: "79% ambition · 43% no next-generation involvement · 1% next-generation leadership", text: "DBS’s October 2026 almanac reports these findings from surveys of more than 200 family offices across Asia, Europe and the Middle East. 79% wish to pass wealth to at least two generations; 43% have not involved successors in wealth planning; 1% say successors lead design and implementation. These are survey findings, not proportions of all Asian families.", url: stewardshipSources.succession },
    { title: "3.5% · advisers reporting most families are fully ready", text: "Julius Baer and EY’s Family Barometer 2026, printed pages 6–7: 3.5% of respondents advising Asia-based UHNW business-owning families say most are fully ready for a sale or next-generation transfer. It is not a direct census of families.", url: stewardshipSources.readiness },
    { title: "80% · lack of family alignment on a sale", text: "The same report, printed pages 4–5: 80% of global adviser respondents identify lack of family alignment as a common limit on sale readiness. Multiple-choice question. This is neither Asia-only nor a failure rate.", url: stewardshipSources.readiness },
  ] },
  { title: "Heritage that adapts", items: [
    { title: "Kongō Gumi · roots in 578", text: "The company records its founding in 578 and its present incorporation in January 2006. Takamatsu describes support beginning in 2005 and a renewed business in 2006, preserving temple-building skills and people. Continuity of craft is distinct from unchanged ownership.", url: stewardshipSources.kongo },
    { title: "Kongō Gumi · the ownership transition", text: "Takamatsu’s account explains the 2005–2006 restructuring. Long history does not mean immunity from financial difficulty or the absence of ownership change.", url: stewardshipSources.transition },
    { title: "Nishiyama Onsen Keiunkan · 705, 52 generations", text: "Julius Baer’s 2023 heritage account describes 52 generations of family operation until an outside leader took charge in 2017. This historical example illustrates continuity with a change in operational leadership.", url: stewardshipSources.keiunkan },
    { title: "Sennen no Yu Koman · roots in 717", text: "Kinosaki’s tourism association dates the inn’s founding to 717. We use that documented founding date, without asserting an independently verified generation count.", url: stewardshipSources.koman },
    { title: "Hōshi Ryokan · 46 generations", text: "The Henokiens’ business profile describes hospitality passed through 46 generations. Founding-year accounts vary between 717 and 718, so the site avoids a single definitive year.", url: stewardshipSources.hoshi },
  ] },
];

export function StewardshipEvidence() {
  return (
    <Dialog>
      <DialogTrigger asChild><button type="button" className="voyage-button">Research and heritage sources <ArrowUpRight size={15} /></button></DialogTrigger>
      <DialogContent className="more-dialog member-details">
        <DialogTitle className="more-dialog-title">The context behind stewardship</DialogTitle>
        <DialogDescription>Published research and historical examples, checked 1 January 2027. Estimates, projections and survey findings are distinct—not Lexhy performance claims.</DialogDescription>
        {evidence.map(group => <section className="member-detail-group" key={group.title}>
          <h3>{group.title}</h3>
          <dl className="member-feature-list">{group.items.map(item => <div key={item.title}>
            <dt>{item.title}</dt><dd>{item.text} <a href={item.url} target="_blank" rel="noopener noreferrer">Read the published source <ArrowUpRight size={12} /></a></dd>
          </div>)}</dl>
        </section>)}
        <p className="member-detail-note">Different reports use different populations, periods and methods. Historical examples are not Lexhy members, partners or promised benefits; stock photographs do not depict these named businesses. General context, not legal or investment advice.</p>
      </DialogContent>
    </Dialog>
  );
}