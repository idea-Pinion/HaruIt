export function toggleFullscreen() {
  const request = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.()
  // 브라우저가 거절하면 F11을 쓰면 된다
  request?.catch(() => {})
}
