/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";
import { stewardshipSources } from "../stewardship-evidence";

// Country-level coordinates from Google Geocoding, 1 January 2027.
export const jurisdictions = [
  { name: "Japan", lat: 36.204824, lng: 138.252924, rate: "55%", kind: "Top marginal inheritance-tax rate", detail: "Above ¥600 million of the statutory-share acquisition amount. Deductions and statutory allocation apply—not a flat estate charge.", source: stewardshipSources.japanTax },
  { name: "South Korea", lat: 35.907757, lng: 127.766922, rate: "50%", kind: "Top marginal inheritance-tax rate", detail: "Above KRW3 billion of taxable amounts, with a progressive deduction. Not an effective tax bill.", source: stewardshipSources.koreaTax },
  { name: "Taiwan", lat: 23.69781, lng: 120.960515, rate: "20%", kind: "Top estate-tax rate", detail: "Progressive 10%, 15% and 20% bands after exemptions and deductions.", source: stewardshipSources.taiwanTax },
  { name: "Singapore", lat: 1.352083, lng: 103.819836, rate: "Abolished", kind: "Estate duty", detail: "Removed for deaths on or after 15 February 2008. Foreign tax and other obligations may remain.", source: stewardshipSources.singaporeEstate },
  { name: "Hong Kong", lat: 22.3193039, lng: 114.1693611, rate: "Abolished", kind: "Estate duty", detail: "Abolished for deaths on or after 11 February 2006. A structure here does not remove obligations elsewhere.", source: stewardshipSources.hongKongEstate },
  { name: "Australia", lat: -25.274398, lng: 133.775136, rate: "None", kind: "No inheritance or estate tax", detail: "Inherited assets may still carry capital-gains or income-tax obligations; superannuation death benefits have separate rules.", source: "https://www.ato.gov.au/individuals-and-families/deceased-estates/if-you-are-a-beneficiary-of-a-deceased-estate/" },
  { name: "New Zealand", lat: -40.900557, lng: 174.885971, rate: "Abolished", kind: "Estate duty", detail: "Abolished for deaths on or after 17 December 1992. This is an estate-duty benchmark, not an exemption from all taxes.", source: "https://www.legislation.govt.nz/act/public/1993/13/en/latest/" },
  { name: "Philippines", lat: 12.879721, lng: 121.774017, rate: "6%", kind: "Estate tax on the net taxable estate", detail: "Applied to the net taxable estate after permitted deductions. Residence, asset location and treaty relief can affect the calculation.", source: "https://www.bir.gov.ph/estate-tax" },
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
        marker.addListener("click", () => setSelected(index));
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
    <p className="voyage-kicker">8 jurisdictions · Inheritance & estate tax</p>
    <h2>One region. Different rules.</h2>
    <div className="tax-map-frame">
      <div ref={host} className="tax-map-surface" aria-label="Interactive APAC tax jurisdiction map" />
      {!enabled && <button className="voyage-button tax-map-open" onPointerDown={event => event.preventDefault()} onClick={() => setEnabled(true)}>Open interactive tax map</button>}
    </div>
    <p className="tax-map-status" role="status">{status}</p>
    {failed && enabled && <p className="tax-map-status">Use the jurisdiction buttons for the sourced overview.</p>}
    <div className="tax-map-choices" aria-label="Tax jurisdictions">
      {/* Pointer focus can scroll the sticky journey away; keyboard focus remains available. */}
      {jurisdictions.map((item, index) => <button key={item.name} aria-pressed={selected === index} onPointerDown={event => event.preventDefault()} onClick={() => { setSelected(index); map.current?.panTo({ lat: item.lat, lng: item.lng }); }}>{item.name}</button>)}
    </div>
    <section className="tax-map-detail" aria-label="Selected jurisdiction tax benchmark">
      <h3>{jurisdiction.name} · {jurisdiction.rate}</h3>
      <strong>{jurisdiction.kind}</strong>
      <p>{jurisdiction.detail}</p>
      <a href={jurisdiction.source} target="_blank" rel="noopener noreferrer">Tax authority source ↗</a>
    </section>
    <p className="voyage-note">Published benchmarks · not your tax bill. Residence, assets and local rules matter. Independent advisers provide advice.</p>
    <p className="tax-map-terms"><a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps terms</a> · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy</a></p>
  </div>;
}