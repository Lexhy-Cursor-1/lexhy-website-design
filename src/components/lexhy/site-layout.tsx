import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";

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
        </div>
        <div className="footer-bottom">
          <p>
            LEXHY is a technology company, not a law firm. General legal and market information
            only, not legal advice.
            <br />
            Stone inscription photograph: <a href="https://commons.wikimedia.org/wiki/File:Ancient_Chinese_Writing_on_Stone_with_Small_Characters.jpg">Gary Todd via Wikimedia Commons</a>,{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Cropped and colour-treated. No affiliation or endorsement implied.
            <br />
            Songkran photograph: <a href="https://commons.wikimedia.org/wiki/File:Sprinkle_Water_Onto_Buddha_Statue_(66257361).jpeg">Theerawat Sangprakarn via Wikimedia Commons</a>,{" "}
            <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Resized and colour-treated. No endorsement implied.
            <br />
            Singapore Grand Prix photograph: <a href="https://www.pexels.com/photo/formula-1-race-car-on-singapore-track-41005154/">Max Zhang via Pexels</a>,{" "}
            <a href="https://www.pexels.com/license/">Pexels License</a>. No affiliation with Formula 1, teams or sponsors. No event access implied.
            <br />
            Australian Open photograph: <a href="https://commons.wikimedia.org/wiki/File:Rod_Laver_Arena_Melbourne_Park_Australian_Open_2023_quarter_final.jpg">Gracchus250 via Wikimedia Commons</a>,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized and colour-treated; adapted photograph under the same licence. No tournament affiliation, player endorsement or event access implied.
          </p>
          <span>© {new Date().getFullYear()} LEXHY</span>
        </div>
      </div>
    </footer>
  );
}
