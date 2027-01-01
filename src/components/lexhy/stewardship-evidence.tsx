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
  faraid: "https://www.muis.gov.sg/get-help/islamic-legacy-planning/faraid/",
  wasiat: "https://www.muis.gov.sg/get-help/islamic-legacy-planning/wasiat/",
  certificate: "https://syariahcourt.gov.sg/Inheritance/Overview",
  muslimLaw: "https://sso.agc.gov.sg/Act/AMLA1966?ProvIds=P17-",
  takharuj: "https://efaraid.mais.gov.my/takharuj/",
  hibah: "http://muftiwp.gov.my/ms/artikel/irsyad-hukum/umum/6277-irsyad-hukum-siri-ke-903-adakah-hibah-merupakan-helah-untuk-lari-daripada-faraid",
  indonesiaGift: "https://marinews.mahkamahagung.go.id/artikel/harmonisasi-khi-fikih-dan-yurisprudensi-0rS",
  wakaf: "https://www.muis.gov.sg/get-help/islamic-legacy-planning/legacy-giving/",
  brunei: "https://www.judiciary.gov.bn/probate-and-administration/apply-for-grant-of-letter-of-probate/",
  disputedWill: "https://www.elitigation.sg/gd/s/2004_SGHC_210",
  familyProvision: "https://sso.agc.gov.sg/Act/IFPA1966",
  malaysiaEstate: "https://www.malaysia.gov.my/my/categories/kematian-pusaka/pembahagian-harta-pusaka/perkara-penting-sebelum-pembahagian-pusaka-bagi-orang-islam",
  indonesiaCourt: "https://www.pa-jakartaselatan.go.id/tugas-dan-fungsi",
  familyLandscape: "https://www.russellreynolds.com/en/insights/articles/asian-family-businesses",
  familyGrowth: "https://www.deloitte.com/southeast-asia/en/about/press-room/deloitte-privates-inaugural-global-family-business-insights-series-report-spotlights-family-business-growth-in-singapore-despite-uncertainty.html",
  familyPlanning: "https://www.sunlife.com/en/newsroom/news-releases/announcement/two-thirds-of-family-businesses-in-asia-say-fair-inheritance-does-not-mean-equal-inheritance/124148/",
  familyPlanning2025: "https://www.hubbis.com/news/sun-life-survey-finds-nearly-75-percent-of-asian-family-businesses-lack-prepared-succession-plans",
  nextGenDigital: "https://globalprivatebanker.net/sun-life-digital-readiness-of-family-business-a-barrier-to-nextgen-succession-in-asia/",
  operatingBusinesses: "https://fundselectorasia.com/asia-pacific-leads-family-office-growth/",
  nextGenControl: "https://www.media-outreach.com/news/hong-kong/2023/12/13/267094/report-by-raffles-family-office-and-campden-wealth-finds-47-of-apac-family-offices-to-be-controlled-by-next-gen-in-five-years-only-56-feel-well-prepared-for-succession/",
};

const evidence = [
  { title: "Family enterprises · scale and ownership", items: [
    { title: "About 85% · APAC companies owned by a family group", text: "Russell Reynolds Associates’ September 2021 article cites this regional estimate. It is historical context, not a new 2026 census, and is not limited to large or listed businesses.", url: stewardshipSources.familyLandscape },
    { title: "Almost US$2 trillion · Asian firms in the global top 750", text: "The same 2021 article reports that over 20% of the top 750 global family businesses ranked by revenue are Asia-based, with almost US$2 trillion in combined revenue. This is a historical ranked cohort, not all Asian family-business revenue or an investment opportunity offered by Lexhy.", url: stewardshipSources.familyLandscape },
    { title: "80% · operating businesses in the APAC family-office sample", text: "Fund Selector Asia’s June 2025 coverage of AlTi Global and Campden Wealth’s Operational Excellence report says 80% of APAC families in the study own an operating business. The study examines 146 single-family offices globally; the figure is a regional survey result, not a census of all wealthy APAC families.", url: stewardshipSources.operatingBusinesses },
    { title: "22% · family share of the US$100 million-plus global cohort", text: "Deloitte’s November 2025 release: family businesses represent 22% of businesses globally with at least US$100 million in revenue. Their annual revenue is projected to rise 84% from 2020 to 2030, versus 59% for non-family businesses. These are cohort estimates and forecasts, not investment returns.", url: stewardshipSources.familyGrowth },
  ] },
  { title: "Singapore · ownership-transition intentions", items: [
    { title: "28% · targeting outside investment or private equity", text: "Deloitte Private’s November 2025 release draws on 1,587 family businesses across 36 countries, including 116 in Singapore. This is the Singapore respondents’ capital intention, not a completed transaction rate or proof that succession caused the investment decision.", url: stewardshipSources.familyGrowth },
    { title: "24% management equity · 15% public listing · 4% business sale", text: "The same Singapore findings report intentions to increase non-family management’s ownership, go public or sell the business, respectively. They are distinct options, not mutually exclusive shares to add together, guaranteed exits or Lexhy deal access.", url: stewardshipSources.familyGrowth },
  ] },
  { title: "Succession preparation · people and fairness", items: [
    { title: "26% fully developed plans · 56% sought professional advice", text: "Sun Life Asia’s October 2026 release reports these findings among surveyed family-business respondents across Asia. The 2026 study covers six markets, not the entire APAC region. Seeking advice is not the same measure as having a fully developed succession plan; neither proves inevitable business failure or a restructuring wave.", url: stewardshipSources.familyPlanning },
    { title: "Vietnam 14% · Hong Kong 20% · Singapore 28% · Indonesia 39%", text: "Hubbis’ November 2025 coverage of Sun Life’s survey reports these country-level fully developed succession-plan rates. They are 2025 findings, not late-2026 rates, and are kept distinct from the 2026 regional 26% result.", url: stewardshipSources.familyPlanning2025 },
    { title: "39% · preparation or experience barrier, up from 28%", text: "Sun Life’s October 2026 release: among families where the next generation is not fully willing to take over, 39% cite lack of preparation or experience, versus 28% in 2025. The denominator is this hesitant-successor subgroup, not all family businesses.", url: stewardshipSources.familyPlanning },
    { title: "23% · digital-innovation barrier, up from 10%", text: "Global Private Banker’s October 2026 coverage reports the same hesitant-successor subgroup’s digital-innovation concern, comparing 2026 with 2025. It describes more than 3,000 survey respondents, including 406 family-business respondents, across Hong Kong, Indonesia, Malaysia, the Philippines, Singapore and Vietnam. This is a reported concern, not demonstrated causation.", url: stewardshipSources.nextGenDigital },
    { title: "Two-thirds · fair inheritance need not mean equal inheritance", text: "Sun Life’s October 2026 release uses ‘two-thirds’, rather than an exact 66%. Contribution to family or business and caregiving responsibilities account for 18%; financial need 16%; wider family circumstances 14%. The brief’s separate 14% caregiving claim is not used. These preferences do not require a particular share structure or override applicable inheritance law.", url: stewardshipSources.familyPlanning },
    { title: "15% → 47% · historical next-generation control projection", text: "Raffles Family Office’s December 2023 release on its Campden Wealth study reports about 15% of APAC family offices under next-generation control and forecasts 47% within five years of that report. This is a 2023 baseline and a roughly 2028 horizon, not a new five-year forecast starting in 2027.", url: stewardshipSources.nextGenControl },
  ] },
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
    { title: "37% · a formal plan covering all wealth", text: "HSBC Private Bank’s Global Families report (December 2026), printed pages 10–11: 3,085 current wealthy business owners across 17 markets. The survey’s specific definition is a formal plan covering all wealth, approved by lawyers; the main journey uses ‘supported by experts’ as broader editorial wording, not a separate survey measure. This is a global survey, not an APAC-only result. The remaining 63% do not automatically face probate freezes, disputes or tax losses.", url: stewardshipSources.families },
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
  { title: "Testamentary freedom, Faraid and court roles", items: [
    { title: "Singapore · family provision outside Muslim estates", text: "The Inheritance (Family Provision) Act empowers courts to order provision from a net estate for qualifying surviving spouses or children. Section 1 excludes deceased Muslims’ estates. This is one reason not to describe common-law testamentary freedom as unrestricted.", url: stewardshipSources.familyProvision },
    { title: "Freedom to make a will is not unlimited", text: "The brief’s unrestricted 100% comparison is not used. Singapore AMLA sections 111–112 impose Muslim-law restrictions for Muslims domiciled in Singapore. Other succession regimes may also impose family-provision, capacity, formality and conflict-of-laws constraints; a will is not a universal override.", url: stewardshipSources.muslimLaw },
    { title: "Faraid · heirs and shares, not a universal ratio", text: "MUIS describes Islamic inheritance rules determining heirs and shares. Entitlements depend on the surviving family and applicable rules; the site does not present a single male/female ratio as the complete system or claim that distribution must fragment an enterprise.", url: stewardshipSources.faraid },
    { title: "Wasiat · up to one-third in Singapore guidance", text: "MUIS describes a Muslim will directing up to one-third to people or organisations other than Faraid beneficiaries. CPF savings are not covered by a wasiat. Do not extrapolate this guidance to all countries or treat consent exceptions as automatic; obtain jurisdiction-specific advice.", url: stewardshipSources.wasiat },
    { title: "Singapore · certificate and probate are distinct", text: "The Syariah Court certifies heirs and shares on facts supplied; it does not hear evidence or determine factual disputes. Its inheritance certificate may support an application for probate or letters of administration at the Family Justice Courts. It does not itself appoint the estate administrator.", url: stewardshipSources.certificate },
    { title: "Malaysia · identify the estate and the relevant authority", text: "Malaysia’s government guide recommends identifying assets, debts, matrimonial-property claims, valid wasiat/hibah and eligible heirs. A Syariah Court faraid certificate may be needed; estate value helps determine the competent authority. Not every estate proceeds through the same High Court route.", url: stewardshipSources.malaysiaEstate },
    { title: "Indonesia · Religious Court jurisdiction", text: "Jakarta Selatan Religious Court’s official statement lists inheritance, wills, gifts and waqf among matters within its jurisdiction between Muslims under Article 49. The site does not claim that heirs can freely choose Islamic, adat or civil law in every case.", url: stewardshipSources.indonesiaCourt },
    { title: "Brunei · Muslim will verification", text: "Brunei Judiciary’s probate guidance requires Syariah High Court verification first for a Muslim person’s will, followed by the probate application. This illustrates local procedure, not a single civil/Syariah process shared by the whole region.", url: stewardshipSources.brunei },
  ] },
  { title: "Lifetime planning and consensual settlements", items: [
    { title: "Hibah · lawful gift, not an avoidance guarantee", text: "Malaysia’s Federal Territories Mufti describes hibah as a voluntary lifetime transfer, valid subject to its requirements and proper intent. It warns against unfairly denying heirs’ rights. Completion, title, timing and jurisdiction need review; a declaration alone does not prove an asset has left an estate.", url: stewardshipSources.hibah },
    { title: "Indonesia · do not import another country’s gift rules", text: "A Supreme Court-hosted explanatory article discusses KHI Article 210’s one-third gift limit and Article 211’s treatment of parental gifts to children in inheritance calculations. This is commentary, not a judgment determining a particular gift’s validity; it refutes blanket claims that every lifetime gift avoids inheritance rules.", url: stewardshipSources.indonesiaGift },
    { title: "Waqf / wakaf · endowment has its own purpose", text: "MUIS describes planned giving to religious institutions and community wakaf through donations, wasiat or nominations. Waqf is not interchangeable with a private family trust, and neither a trust nor endowment guarantees business control or exemption from succession, tax or creditor rules.", url: stewardshipSources.wakaf },
    { title: "Takharruj / takharuj · consensual reallocation", text: "Selangor’s Islamic Religious Council explains an heir’s voluntary withdrawal from part or all of a share, with or without compensation, subject to agreement of all heirs involved. It is not a founder’s unilateral instruction or permission to disregard an heir’s entitlement.", url: stewardshipSources.takharuj },
    { title: "Holding companies, trusts and shareholder agreements", text: "Asset mapping precedes structure selection. These are questions for independent advisers about title, voting control, economic rights, enforceability and funding—not a documented successful-transfer case or a way to make heirs’ rights disappear. No Lexhy legal implementation or guaranteed preservation is claimed.", url: stewardshipSources.families },
  ] },
  { title: "Disputes and heritage · documented examples", items: [
    { title: "Mohamed Ismail bin Ibrahim v Mohammad Taha bin Ibrahim · 2004", text: "Singapore High Court [2004] SGHC 210 considers challenged declarations and bequests in a Muslim will, including nuzriah and fatwa-related issues. It demonstrates that drafting and classification can be contested, not that every Muslim estate is paralysed. No estate-loss amount or duration is inferred.", url: stewardshipSources.disputedWill },
    { title: "Keiunkan · continuity with changed leadership", text: "The documented heritage account describes 52 generations and outside leadership from 2017. It does not verify a particular Shariah structure, uninterrupted family ownership, a smooth financial transfer or measured operational success. This is heritage context, not a Lexhy case study.", url: stewardshipSources.keiunkan },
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