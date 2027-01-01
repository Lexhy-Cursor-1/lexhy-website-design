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
  families: "https://www.privatebanking.hsbc.com/content/dam/privatebanking/gpb/uhnw/global-families-report/hsbc-global-families-report.pdf",
  japanTax: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4155.htm",
  koreaTax: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7957&mi=2540",
  taiwanTax: "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/payable/aYEGrlw",
  singaporeEstate: "https://www.iras.gov.sg/taxes/other-taxes/estate-duty/estate-duty",
  hongKongEstate: "https://www.ird.gov.hk/eng/tax/edu.htm",
  sfoFramework: "https://www.mas.gov.sg/news/media-releases/2026/revised-framework-for-single-family-offices-to-take-effect-on-15-june-2026",
  sfoNotice: "https://form.gov.sg/673c4182bf8224452115154e",
  sfoFunds: "https://www.pwc.com/sg/en/tax/assets/bulletin/202609.pdf",
  transparency: "https://www.oecd.org/en/publications/consolidated-text-of-the-common-reporting-standard-2025_055664b1-en.html",
  reportingDates: "https://www.oecd.org/en/about/news/announcements/2024/10/crypto-asset-reporting-framework-and-amended-common-reporting-standard-oecd-releases-it-format-for-transmitting-information-and-issues-interpretative-guidance.html",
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
  { title: "Legal preparation and family communication", items: [
    { title: "37% · a formal plan covering all wealth, approved by lawyers", text: "HSBC Private Bank’s Global Families report (December 2026), printed pages 10–11: 3,085 current wealthy business owners across 17 markets. This is a global survey, not an APAC-only result. The remaining 63% do not automatically face probate freezes, disputes or tax losses.", url: stewardshipSources.families },
    { title: "38% spouses · 55% children only partly aware or unaware", text: "The same report, printed pages 6–7, records entrepreneurs’ assessments of beneficiaries’ awareness. These are reported communication gaps, not proof of failed inheritances or a survey of the beneficiaries themselves.", url: stewardshipSources.families },
    { title: "Asset mapping before structures", text: "The report’s asset-mapping chapter distinguishes assets, ownership and geography before selecting structures. Lexhy’s shared workspace can organise context for independent advisers; it does not establish a trust or implement an estate plan.", url: stewardshipSources.families },
  ] },
  { title: "Jurisdiction-specific inheritance benchmarks", items: [
    { title: "Japan · 55% top marginal inheritance-tax rate", text: "National Tax Agency rate table: the 55% band applies above ¥600 million of the statutory-share acquisition amount used in the calculation. Deductions and statutory allocation apply. It is not a flat 55% charge on an entire estate or a prediction of any member’s liability.", url: stewardshipSources.japanTax },
    { title: "South Korea · 50% top marginal inheritance-tax rate", text: "National Tax Service rate table: the 50% band applies to taxable amounts above KRW3 billion, with a progressive deduction. This is a published rate benchmark, not an effective tax bill; the brief’s separate 60% premium claim is not used.", url: stewardshipSources.koreaTax },
    { title: "Taiwan · 20% top estate-tax rate", text: "Ministry of Finance estate-tax guidance lists 10%, 15% and 20% bands on net taxable estates after exemptions and deductions. This does not establish equal shares or resolve reserved-share rights for a particular family.", url: stewardshipSources.taiwanTax },
    { title: "Singapore · estate duty removed from 15 February 2008", text: "IRAS confirms removal for deaths on or after this date. It does not eliminate foreign-country tax, probate, succession or reporting questions.", url: stewardshipSources.singaporeEstate },
    { title: "Hong Kong · estate duty abolished from 11 February 2006", text: "The Inland Revenue Department confirms abolition for deaths on or after this date. A Hong Kong structure does not by itself remove obligations elsewhere.", url: stewardshipSources.hongKongEstate },
  ] },
  { title: "Singapore family-office substance", items: [
    { title: "14 days · new SFO commencement notice", text: "The MAS notification form requires submission within 14 days of commencement under the licensing-exemption framework. This is an SFO obligation, not a Lexhy membership requirement.", url: stewardshipSources.sfoNotice },
    { title: "15 June 2027 · existing SFO transition deadline", text: "MAS’s revised framework took effect on 15 June 2026, with a one-year transition for existing SFOs. Qualifying SFOs notify MAS, maintain a MAS-licensed bank account and file annual returns. Exemption remains conditional.", url: stewardshipSources.sfoFramework },
    { title: "S$20 million / S$50 million · designated-investment AUM", text: "PwC’s September 2026 summary of MAS Circular FDD Cir 05/2026, page 2, covers SFO fund awards from 1 August 2026: Section 13O requires S$20 million and Section 13U S$50 million at application and each financial year end. These are fund tax-incentive conditions, not conditions for every SFO or Lexhy member.", url: stewardshipSources.sfoFunds },
    { title: "2 / 3 investment professionals · at least one non-family member", text: "For the same awards, the SFO employs at least two Singapore-tax-resident investment professionals for 13O or three for 13U, including at least one non-family member. A first-basis-period hiring grace applies as specified in the source.", url: stewardshipSources.sfoFunds },
    { title: "S$200,000 → S$500,000 → S$1 million · local business spending", text: "Annual local spending bands for the same 13O/13U awards: AUM below S$250 million; S$250 million to below S$2 billion; and S$2 billion or more, respectively. This is spending, not a tax rate or membership fee.", url: stewardshipSources.sfoFunds },
    { title: "Lower of 10% of designated-investment AUM or S$10 million", text: "The refined capital-deployment condition permits qualifying designated investments listed on approved exchanges, distributed by MAS-licensed institutions subject to exclusions, or qualifying unlisted Singapore operating companies. It is not a blanket requirement to buy domestic assets. Timing and award conditions apply.", url: stewardshipSources.sfoFunds },
  ] },
  { title: "Cross-border transparency", items: [
    { title: "Amended CRS · wider digital-finance coverage", text: "The OECD consolidated standard includes specified e-money products, central bank digital currencies and indirect crypto-asset investments, alongside strengthened due diligence. It is distinct from CARF and does not establish automatic audit exposure for every trust.", url: stewardshipSources.transparency },
    { title: "2027 · expected first amended-CRS and CARF exchanges", text: "The OECD sets expected first exchanges in 2027; domestic implementation and participation vary. The site does not imply that all jurisdictions already apply identical digital-asset reporting rules.", url: stewardshipSources.reportingDates },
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