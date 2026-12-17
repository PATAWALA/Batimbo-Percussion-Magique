/**
 * The beadwork band: the chevron and diamond pattern woven into the drummers'
 * sashes, headbands and armbands, in red, green and white. The tile lives in
 * globals.css (.bead-band) so the band can repeat without duplicate SVG ids.
 */
export function BeadBand({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`bead-band ${className}`} />;
}
