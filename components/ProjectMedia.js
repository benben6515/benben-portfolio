import { useEffect, useRef } from 'react'

// A project's media: a silent looping MP4, started when it scrolls near the viewport, or a plain image.
function ProjectMedia({ image, video, width, height, alt, className }) {
  const videoRef = useRef(null)

  // Autoplay requires the element to be muted, near the viewport, and free of a reduced-motion
  // preference — all conditions this effect checks before calling play(). Visitors who prefer
  // reduced motion just keep the poster.
  useEffect(() => {
    const element = videoRef.current
    if (!element) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let isVisible = false

    const syncPlayback = () => {
      if (!isVisible || reducedMotion.matches) {
        element.pause()
        return
      }
      element.play().catch(() => {})
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        syncPlayback()
      },
      { rootMargin: '50px' }
    )
    observer.observe(element)
    reducedMotion.addEventListener('change', syncPlayback)

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncPlayback)
    }
  }, [])

  if (video) {
    // A <video> without controls has no implicit ARIA role, so set one explicitly.
    const mediaAria = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true }
    return (
      <video
        ref={videoRef}
        className={className}
        src={video}
        poster={image}
        width={width}
        height={height}
        loop
        muted
        playsInline
        preload="none"
        {...mediaAria}
      />
    )
  }

  return <img className={className} src={image} alt={alt} width={width} height={height} loading="lazy" />
}

export default ProjectMedia
