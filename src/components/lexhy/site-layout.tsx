import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <Link to="/" hash="thesis" onClick={close}>
            Why Lexhy
          </Link>
          <Link to="/" hash="release-1" onClick={close}>
            Release 1
          </Link>
          <Link
            to="/how-it-works"
            onClick={close}
            className={pathname === "/how-it-works" ? "active" : ""}
          >
            How it works
          </Link>
          <Link to="/" hash="coming-soon" onClick={close}>
            Coming soon
          </Link>
          <Link to="/" hash="pricing" onClick={close}>
            Membership
          </Link>
          <Link to="/law-firms" onClick={close} className="button header-cta">
            For law firms <ArrowUpRight size={14} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <span className="footer-tagline">Independent by design. Connected by invitation.</span>
          <a href="mailto:contact@lexhygroup.com">
            Contact us <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-links">
          <Link to="/" hash="thesis">
            Why
          </Link>
          <Link to="/" hash="app">
            The app
          </Link>
          <Link to="/" hash="passport">
            Identity
          </Link>
          <Link to="/" hash="standard">
            The standard
          </Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/law-firms">For law firms</Link>
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className="footer-credit-link">Photography credits</button>
            </DialogTrigger>
            <DialogContent className="more-dialog member-details photography-credits">
              <DialogTitle className="more-dialog-title">Photography credits</DialogTitle>
              <DialogDescription>Photograph sources, licences and usage notices.</DialogDescription>
              <section className="member-detail-group">
                <h3>Heritage, generations and art</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/close-up-of-hands-in-woodworking-craftsmanship-30907888/">Heritage craftsmanship · Đậu Photograph</a>; <a href="https://www.pexels.com/photo/closeup-of-women-holding-hands-19810784/">Across generations · Ekam Juneja</a>; <a href="https://www.pexels.com/photo/vibrant-art-palette-with-brushes-in-studio-29218917/">Art palette · Jean-Philippe Canto</a>, via Pexels under the <a href="https://www.pexels.com/license/">Pexels License</a>, permitting commercial website use. Cropped and colour-treated. Illustrative craft, generational connection and art-making details; not named heritage businesses, evidence of a wealth transfer, actual Lexhy members or endorsement. No identifiable faces, visible brands or finished artworks in the displayed crops.</p>
              </section>
              <section className="member-detail-group">
                <h3>Collaborative workspace</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/modern-conference-space-with-city-view-in-sydney-36306535/">Modern conference space · Katie Barget</a>, via Pexels under the <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. The source page records the location as Sydney, New South Wales, Australia. The displayed crop has no identifiable people; distant building signage across the harbour is part of the real cityscape, not a caption or endorsement. Illustrative workplace setting, not a Lexhy office, member gathering or live workspace. The phone timeline and checklist are original illustrative sample screens.</p>
              </section>
              <section className="member-detail-group">
                <h3>Waitlist, geolocation and calls</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/envelope-and-paper-sheet-5706021/">Invitation stationery · kaboompics</a>; <a href="https://www.pexels.com/photo/a-marbled-table-with-black-smartphone-beside-writing-materials-6373190/">Marble desk and mobile · KATRIN BOLOVTSOVA</a>; <a href="https://www.pexels.com/photo/vintage-telephones-on-a-table-19504831/">Classic telephone detail · tu nguyen</a>, via Pexels under the <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative objects, not actual member invitations, live geolocation or lawyer calls; no product endorsement implied.</p>
              </section>
              <section className="member-detail-group">
                <h3>Private aviation</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/luxurious-furniture-in-private-jet-14914173/">Katie Cerami via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no aircraft ownership, operator endorsement, partnership or travel entitlement implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Yacht deck</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/luxurious-yacht-deck-overlooking-whitsunday-waters-40548274/">Kate Branch via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no vessel ownership, charter entitlement, partnership or endorsement implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Measured thinking</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/a-graph-paper-beside-a-ruler-and-compass-5412196/">kaboompics via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Wind energy</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/aerial-view-of-wind-turbines-16312100/">Radoslaw Sikorski via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative industry interest, not a Lexhy project or partnership.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Australian coast</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/an-aerial-shot-of-a-beautiful-shore-10916345/">Danilo Riba via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no affiliation or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Work and reflection</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/fountain-pen-on-top-of-open-notebook-273015/">Pixabay via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Solar energy</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/close-up-of-solar-panels-18523430/">Budget Bizar via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative industry interest, not a Lexhy project or partnership.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Construction and manufacturing</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/facade-of-unfinished-concrete-building-at-construction-site-7108782/">Construction framework · Mathias Reding</a>; <a href="https://www.pexels.com/photo/machine-producing-metal-parts-in-factory-17937673/">Manufacturing process · Cọ Sơn Thanh Bình</a>, via Pexels under the <a href="https://www.pexels.com/license/">Pexels License</a>, permitting free commercial website use and modification. Cropped and colour-treated. Displayed crops exclude identifiable people and visible brands. Illustrative businesses of interest, not Lexhy operations, holdings, partnerships or investment offers.</p>
              </section>
              <section className="member-detail-group">
                <h3>Travel above the clouds</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/view-of-an-airplane-wing-12536160/">Francesco Ungaro via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no airline affiliation or travel entitlement implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Golf details</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/close-up-photo-of-golf-ball-5487300/">Jurie Maree via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative shared interest, not an organised event or club partnership.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Tea ceremony details</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/traditional-chinese-tea-ceremony-setup-37411382/">Li Chunyu via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no affiliation or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Milford Sound</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/stunning-milford-sound-landscape-in-new-zealand-38127742/">Tom Macret via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no affiliation or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Considered curation</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/bonsai-tree-in-pot-16365467/">Nguyen Huy via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement, partnership or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Precision engineering</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/close-up-of-intricate-metal-gears-and-cogs-28390683/">Олександр К via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement, partnership or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Tennis details</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/tennis-ball-on-court-11929057/">Olga Kobylko via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement, partnership or access implied.
                </p>
              </section>
              <section className="member-detail-group">
                <h3>Northland coast</h3>
                <p className="member-detail-note"><a href="https://www.pexels.com/photo/aerial-view-of-langs-beach-new-zealand-shoreline-32947334/">Ollie Craig via Pexels</a>,{" "}
                  <a href="https://www.pexels.com/license/">Pexels License</a>. Cropped and colour-treated. Illustrative only; no endorsement, partnership or access implied.
                </p>
              </section>
            </DialogContent>
          </Dialog>
        </div>
        <div className="footer-bottom">
          <p>
            LEXHY is a technology company, not a law firm. General legal and market information
            only, not legal advice.

          </p>
          <span>© {new Date().getFullYear()} LEXHY</span>
        </div>
      </div>
    </footer>
  );
}
