import { useId } from 'react'

// A circular line of text that slowly spins around a centre star.
export default function RotatingBadge({ text, className = '' }) {
  const pathId = `badge-path-${useId().replace(/:/g, '')}`

  return (
    <div className={`rotating-badge ${className}`} aria-hidden="true" dir="ltr">
      <svg viewBox="0 0 120 120" className="rotating-badge-ring">
        <defs>
          <path id={pathId} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href={`#${pathId}`} textLength="289" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="rotating-badge-core">✳</span>
    </div>
  )
}
