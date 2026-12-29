/** Bends what passes behind the bar near its edges, like thick glass. The
 *  map is neutral grey in the middle (no bend) and pushes inwards at the
 *  rim. Chromium only: other browsers can't use an SVG filter as a
 *  backdrop, and keep the plain blurred glass. */
export function LiquidLens({ width, height }: { width: number; height: number }) {
  const r = height / 2
  const rim = 9
  const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="red"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="blue"/></linearGradient><filter id="b"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="100%" height="100%"/><rect width="100%" height="100%" rx="${r}" fill="url(#x)"/><rect width="100%" height="100%" rx="${r}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${rim}" y="${rim}" width="${width - rim * 2}" height="${height - rim * 2}" rx="${r - rim}" fill="rgb(128,128,128)" filter="url(#b)"/></svg>`
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="liquid-lens" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feImage href={`data:image/svg+xml,${encodeURIComponent(map)}`} x="0" y="0" width={width} height={height} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale="-56" xChannelSelector="R" yChannelSelector="B" />
      </filter>
    </svg>
  )
}
