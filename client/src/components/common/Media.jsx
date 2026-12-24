import { useState } from 'react'
import { ImageOff, Film } from 'lucide-react'
import PlaceholderMedia from './PlaceholderMedia.jsx'

export default function Media({ src, alt = '', type = 'image', className = '', art, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <PlaceholderMedia art={art} label={type === 'video' ? 'Video coming soon' : 'Image coming soon'} icon={type === 'video' ? Film : ImageOff} className={className} />
  }
  if (type === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(src)) {
    return (
      <video
        src={src}
        className={className}
        controls={rest.controls ?? false}
        muted
        loop
        playsInline
        autoPlay={rest.autoPlay}
        onError={() => setFailed(true)}
        {...rest}
      />
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} {...rest} />
}
