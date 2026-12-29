/** The app icon's two glass panes, taken from its vector source. Used on
 *  the violet field, where the full tile would vanish into the ground. */
export function LogoMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="26 26 56 56" fill="#fff" className={className} aria-hidden="true" focusable="false">
      <path fillOpacity=".42" d="M55.23 65.73L56.59 65.73C57.33 65.73 57.93 66.29 58.01 67L58.01 67.15C58.01 67.93 57.38 68.57 56.59 68.57L47.09 68.57C46.35 68.57 45.75 68.01 45.67 67.29L45.67 67.15C45.67 66.36 46.30 65.73 47.09 65.73L48.44 65.73L48.44 62.02L55.23 62.02Z" />
      <path fillOpacity=".42" d="M74.68 35.73L74.68 42.90C74.60 42.89 74.52 42.89 74.43 42.89L64.43 42.89C61.91 42.89 59.86 44.93 59.86 47.46L59.86 60.17L34.19 60.17C31.32 60.17 29 57.85 29 54.99L29 35.73C29 32.86 31.32 30.54 34.19 30.54L69.49 30.54C72.36 30.54 74.68 32.86 74.68 35.73Z" />
      <path fillOpacity=".6" d="M79 47.46L79 72.89C79 75.41 76.95 77.46 74.43 77.46L64.43 77.46C61.91 77.46 59.86 75.41 59.86 72.89L59.86 60.17L69.49 60.17C72.36 60.17 74.68 57.85 74.68 54.99L74.68 42.90C77.09 43.02 79 45.02 79 47.46Z" />
      <path d="M74.68 42.90L74.68 54.99C74.68 57.85 72.36 60.17 69.49 60.17L59.86 60.17L59.86 47.46C59.86 44.93 61.91 42.89 64.43 42.89L74.43 42.89C74.52 42.89 74.60 42.89 74.68 42.90Z" />
      <circle cx="51.84" cy="72.52" r="1.7" />
    </svg>
  )
}
