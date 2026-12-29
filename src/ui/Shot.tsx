import { url } from '../lib/paths'

/** Real app screenshots, framed in the icon's glass pane. */
export function MacShot({ file, alt, sizes, eager = false, className = '' }: {
  file: string
  alt: string
  sizes: string
  eager?: boolean
  className?: string
}) {
  return (
    <img
      src={url(`/shots/${file}.webp`)}
      srcSet={`${url(`/shots/${file}.webp`)} 1144w, ${url(`/shots/${file}@2x.webp`)} 2288w`}
      sizes={sizes}
      width={2288}
      height={1304}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={`block h-auto w-full rounded-[clamp(6px,1vw,12px)] ${className}`}
    />
  )
}

export function PhoneShot({ file, alt, eager = false, className = '' }: {
  file: string
  alt: string
  eager?: boolean
  className?: string
}) {
  return (
    <div className={`pane p-[clamp(3px,0.5vw,7px)] ${className}`} style={{ borderRadius: '13% / 6.4%' }}>
      <img
        src={url(`/shots/${file}.webp`)}
        width={461}
        height={1000}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
        style={{ borderRadius: '11% / 5.1%' }}
      />
    </div>
  )
}
