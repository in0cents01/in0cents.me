import { useState } from 'react'

export default function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative size-40 overflow-hidden rounded-full bg-soft sm:size-[200px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center text-4xl font-bold text-accent"
      >
        TS
      </div>
      {!failed && (
        <img
          src="./portrait.webp"
          alt="Portrait of That Sothoun"
          width="200"
          height="200"
          fetchPriority="high"
          onError={() => setFailed(true)}
          className="relative size-full object-cover"
        />
      )}
    </div>
  )
}
