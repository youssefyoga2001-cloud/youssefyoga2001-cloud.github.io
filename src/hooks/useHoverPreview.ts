import { useRef, useState } from 'react'

/**
 * Hover-to-preview for a muted looping <video> layered over a poster.
 *
 * `playing` drives the cross-fade; it only flips once play() has actually resolved, so
 * the poster stays up until there is a real frame to show. The `hovering` ref guards the
 * race where play() resolves after the pointer has already left — without it the clip
 * keeps running under a tile the user is no longer on.
 */
export function useHoverPreview() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const hovering = useRef(false)

  const start = () => {
    hovering.current = true
    const video = videoRef.current
    if (!video) return
    video
      .play()
      .then(() => {
        if (hovering.current) setPlaying(true)
        else video.pause()
      })
      .catch(() => {})
  }

  const stop = () => {
    hovering.current = false
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
    setPlaying(false)
  }

  return { videoRef, playing, start, stop }
}
