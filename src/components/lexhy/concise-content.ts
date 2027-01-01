import { passportHtml } from "./original-content";

export const anonymousPassportHtml = passportHtml
  .replaceAll("Bethel Chambers LLC", "Singapore counsel")
  .replaceAll("Bethel Chambers", "Singapore counsel")
  .replaceAll("Kirana Partners", "Malaysia counsel")
  .replaceAll("Meridian Chambers", "Hong Kong counsel")
  .replaceAll("Kowhai Law", "New Zealand counsel")
  .replaceAll("Sundara &amp; Co", "Indonesia counsel")
  .replaceAll("Emirates Chambers", "UAE counsel");
