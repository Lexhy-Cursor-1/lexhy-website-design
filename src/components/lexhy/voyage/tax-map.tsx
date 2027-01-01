/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";
import { stewardshipSources } from "../stewardship-evidence";

// Country-level coordinates from Google Geocoding, 1 January 2027. Jurisdictions without a checked published source are left out.
export const jurisdictions = [
  { name: "Japan", lat: 36.204824, lng: 138.252924, rate: "55%", kind: "Top marginal inheritance-tax rate", detail: "Above ¥600 million of the statutory-share acquisition amount. Deductions and statutory allocation apply—not a flat estate charge.", source: stewardshipSources.japanTax },
  { name: "South Korea", lat: 35.907757, lng: 127.766922, rate: "50%", kind: "Top marginal inheritance-tax rate", detail: "Above KRW3 billion of taxable amounts, with a progressive deduction. Not an effective tax bill.", source: stewardshipSources.koreaTax },
  { name: "Taiwan", lat: 23.69781, lng: 120.960515, rate: "20%", kind: "Top estate-tax rate", detail: "Progressive 10%, 15% and 20% bands after exemptions and deductions.", source: stewardshipSources.taiwanTax },
  { name: "Thailand", lat: 15.870032, lng: 100.992541, rate: "10%", kind: "Inheritance tax above THB100 million", detail: "5% for ascendants and descendants; spouses are exempt. Applies to the value of a legacy above THB100 million from each testator.", source: "https://taxsummaries.pwc.com/thailand/individual/other-taxes" },
  { name: "Vietnam", lat: 14.058324, lng: 108.277199, rate: "10%", kind: "Personal income tax on inheritances", detail: "Applies to inheritances above VND20 million. An income-tax charge on the recipient, not a separate estate tax.", source: "https://taxsummaries.pwc.com/vietnam/individual/income-determination" },
  { name: "Philippines", lat: 12.879721, lng: 121.774017, rate: "6%", kind: "Estate tax on the net taxable estate", detail: "Applied to the net taxable estate after permitted deductions. Residence, asset location and treaty relief can affect the calculation.", source: "https://www.bir.gov.ph/estate-tax" },
  { name: "Singapore", lat: 1.352083, lng: 103.819836, rate: "Abolished", kind: "Estate duty", detail: "Removed for deaths on or after 15 February 2008. Foreign tax and other obligations may remain.", source: stewardshipSources.singaporeEstate },
  { name: "Hong Kong", lat: 22.3193039, lng: 114.1693611, rate: "Abolished", kind: "Estate duty", detail: "Abolished for deaths on or after 11 February 2006. A structure here does not remove obligations elsewhere.", source: stewardshipSources.hongKongEstate },
  { name: "Mainland China", lat: 35.86166, lng: 104.195397, rate: "None", kind: "No inheritance tax", detail: "No inheritance or gift tax is listed. Other taxes and transfer charges may still apply.", source: "https://taxsummaries.pwc.com/quick-charts/inheritance-and-gift-tax-rates" },
  { name: "Macau", lat: 22.198745, lng: 113.543873, rate: "None", kind: "No inheritance tax", detail: "No inheritance or gift tax is listed. Obligations elsewhere may remain.", source: "https://taxsummaries.pwc.com/quick-charts/inheritance-and-gift-tax-rates" },
  { name: "India", lat: 20.593684, lng: 78.96288, rate: "None", kind: "No inheritance tax", detail: "Receipts under a will or by inheritance are not taxed as income. Certain other gifts can be taxed in the recipient’s hands.", source: "https://taxsummaries.pwc.com/india/individual/other-taxes" },
  { name: "Indonesia", lat: -0.789275, lng: 113.921327, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Acquiring land and buildings by inheritance can still attract a transfer duty above a regional threshold.", source: "https://taxsummaries.pwc.com/indonesia/individual/other-taxes" },
  { name: "Malaysia", lat: 4.210484, lng: 101.975766, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Stamp duty, property gains and foreign obligations are separate questions.", source: "https://taxsummaries.pwc.com/malaysia/individual/other-taxes" },
  { name: "Brunei", lat: 4.535277, lng: 114.727669, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Obligations in other jurisdictions may remain.", source: "https://taxsummaries.pwc.com/brunei-darussalam/individual/other-taxes" },
  { name: "Cambodia", lat: 12.565679, lng: 104.990963, rate: "None", kind: "No inheritance tax", detail: "No inheritance or gift tax is listed. Other transfer charges may apply.", source: "https://taxsummaries.pwc.com/quick-charts/inheritance-and-gift-tax-rates" },
  { name: "Laos", lat: 19.85627, lng: 102.495496, rate: "None", kind: "No inheritance tax", detail: "No inheritance tax is listed; a 5% gift rate is listed separately.", source: "https://taxsummaries.pwc.com/quick-charts/inheritance-and-gift-tax-rates" },
  { name: "Myanmar", lat: 21.916221, lng: 95.955974, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Stamp duty can apply to transfers of property.", source: "https://taxsummaries.pwc.com/myanmar/individual/other-taxes" },
  { name: "Mongolia", lat: 46.862496, lng: 103.846656, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Annual immovable-property tax is a separate charge.", source: "https://taxsummaries.pwc.com/mongolia/individual/other-taxes" },
  { name: "Bangladesh", lat: 23.684994, lng: 90.356331, rate: "None", kind: "No inheritance tax", detail: "A separate surcharge based on net wealth can apply to individuals.", source: "https://taxsummaries.pwc.com/bangladesh/individual/other-taxes" },
  { name: "Pakistan", lat: 30.375321, lng: 69.345116, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Provincial stamp duty and registration taxes can apply to transfers.", source: "https://taxsummaries.pwc.com/pakistan/individual/other-taxes" },
  { name: "Australia", lat: -25.274398, lng: 133.775136, rate: "None", kind: "No inheritance or estate tax", detail: "Inherited assets may still carry capital-gains or income-tax obligations; superannuation death benefits have separate rules.", source: "https://www.ato.gov.au/individuals-and-families/deceased-estates/if-you-are-a-beneficiary-of-a-deceased-estate/" },
  { name: "New Zealand", lat: -40.900557, lng: 174.885971, rate: "Abolished", kind: "Estate duty", detail: "Abolished for deaths on or after 17 December 1992. This is an estate-duty benchmark, not an exemption from all taxes.", source: "https://www.legislation.govt.nz/act/public/1993/13/en/latest/" },
  { name: "Papua New Guinea", lat: -6.314993, lng: 143.95555, rate: "None", kind: "No inheritance, estate or gift tax", detail: "Stamp duty applies to certain documents and transactions.", source: "https://taxsummaries.pwc.com/papua-new-guinea/individual/other-taxes" },
];

let mapsLoading: Promise<void> | undefined;
function loadMaps() {
  if (typeof google !== "undefined" && google.maps?.Map) return Promise.resolve();
  if (!mapsLoading) mapsLoading = new Promise<void>((resolve, reject) => {
    const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
    if (!key) { reject(new Error("Google Maps is not configured.")); return; }
    const callbacks = window as Window & { lexhyTaxMapReady?: () => void };
    const script = document.createElement("script");
    const fail = () => {
      window.clearTimeout(timeout);
      delete callbacks.lexhyTaxMapReady;
      script.remove();
      reject(new Error("Google Maps could not load. Please try again."));
    };
    const timeout = window.setTimeout(fail, 15000);
    callbacks.lexhyTaxMapReady = () => { window.clearTimeout(timeout); delete callbacks.lexhyTaxMapReady; resolve(); };
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=lexhyTaxMapReady&language=en&region=SG&channel=${encodeURIComponent(import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'] ?? '')}`;
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  }).catch(error => { mapsLoading = undefined; throw error; });
  return mapsLoading;
}

export function TaxMap() {
  const [selected, setSelected] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState("Choose a jurisdiction below, or open the interactive map.");
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const choices = useRef<HTMLDivElement>(null);
  const jurisdiction = jurisdictions[selected] ?? jurisdictions[0]!;

  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    const markers: google.maps.Marker[] = [];
    const callbacks = window as Window & { gm_authFailure?: () => void };
    const previousAuthFailure = callbacks.gm_authFailure;
    callbacks.gm_authFailure = () => {
      if (disposed) return;
      setStatus("Google Maps could not authorise this website. The tax comparisons below remain available.");
      setFailed(true);
    };
    setFailed(false);
    setStatus("Loading Google Maps…");
    void loadMaps().then(() => {
      if (disposed || !host.current) return;
      const instance = new google.maps.Map(host.current, {
        center: { lat: 21, lng: 120 }, zoom: 3, clickableIcons: false,
        mapTypeControl: false, streetViewControl: false, fullscreenControl: true,
        gestureHandling: "cooperative", zoomControl: true,
        styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
      });
      map.current = instance;
      const bounds = new google.maps.LatLngBounds();
      jurisdictions.forEach((item, index) => {
        const position = { lat: item.lat, lng: item.lng };
        bounds.extend(position);
        const marker = new google.maps.Marker({ map: instance, position, title: `${item.name}: ${item.rate} · ${item.kind}`, label: item.rate === "Abolished" || item.rate === "None" ? "—" : item.rate });
        marker.addListener("click", () => { setSelected(index); const row = choices.current; const chip = row?.children[index]; if (row && chip instanceof HTMLElement) row.scrollTo({ left: chip.offsetLeft - row.offsetLeft - 16, behavior: "smooth" }); });
        markers.push(marker);
      });
      instance.fitBounds(bounds, 24);
      setStatus("Select a marker. Use two fingers to move the map; pinch to zoom.");
    }).catch(() => { if (!disposed) { setFailed(true); setEnabled(false); setStatus("The map could not load. Try opening it again; tax comparisons remain available below."); } });
    return () => {
      disposed = true;
      if (previousAuthFailure) callbacks.gm_authFailure = previousAuthFailure;
      else delete callbacks.gm_authFailure;
      markers.forEach(marker => { google.maps.event.clearInstanceListeners(marker); marker.setMap(null); });
      map.current = null;
    };
  }, [enabled]);

  return <div className="tax-map-content" data-fit>
    <p className="voyage-kicker">{jurisdictions.length} APAC jurisdictions · Inheritance & estate tax</p>
    <h2>One region. Different rules.</h2>
    <div className="tax-map-frame">
      <div ref={host} className="tax-map-surface" aria-label="Interactive APAC tax jurisdiction map" />
      {!enabled && <button className="voyage-button tax-map-open" onPointerDown={event => event.preventDefault()} onClick={() => setEnabled(true)}>Open interactive tax map</button>}
    </div>
    <p className="tax-map-status" role="status">{status}</p>
    {failed && enabled && <p className="tax-map-status">Use the jurisdiction buttons for the sourced overview.</p>}
    <div ref={choices} className="tax-map-choices" role="group" aria-label="Tax jurisdictions">
      {/* Pointer focus can scroll the sticky journey away; keyboard focus remains available. */}
      {jurisdictions.map((item, index) => <button key={item.name} aria-pressed={selected === index} onPointerDown={event => event.preventDefault()} onClick={() => { setSelected(index); map.current?.panTo({ lat: item.lat, lng: item.lng }); }}>{item.name}</button>)}
    </div>
    <section className="tax-map-detail" aria-label="Selected jurisdiction tax benchmark">
      <h3>{jurisdiction.name} · {jurisdiction.rate}</h3>
      <strong>{jurisdiction.kind}</strong>
      <p>{jurisdiction.detail}</p>
      <a href={jurisdiction.source} target="_blank" rel="noopener noreferrer">Published source ↗</a>
    </section>
    <p className="tax-map-status tax-map-swipe">Swipe the list for more jurisdictions.</p>
    <p className="voyage-note">Published benchmarks · not your tax bill. Residence, assets and local rules matter. Independent advisers provide advice.</p>
    <p className="tax-map-terms"><a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps terms</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy</a></p>
  </div>;
}