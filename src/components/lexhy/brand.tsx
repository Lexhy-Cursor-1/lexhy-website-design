import { Link } from "@tanstack/react-router";

export function LexhyMark() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="lexhy-mark">
      <g fill="currentColor">
        <path d="M8 15H32Q35 15 35 18V59Q35 62 38 62H55Q58 62 58 65V87Q58 90 55 90H8Q5 90 5 87V18Q5 15 8 15Z" />
        <path d="M45 10H92Q95 10 95 13V82Q95 85 92 85H68Q65 85 65 82V41Q65 38 62 38H45Q42 38 42 35V13Q42 10 45 10Z" />
      </g>
    </svg>
  );
}
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Lexhy home">
      <LexhyMark />
      <span>LEXHY</span>
    </Link>
  );
}
