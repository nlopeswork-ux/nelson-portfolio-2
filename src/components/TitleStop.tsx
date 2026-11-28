// The orange dot that ends a sentence-title (the logo's dot, at the end of the thread).
// Drawn, not typed: aria-hidden, with a real full stop kept for screen readers.
export default function TitleStop() {
  return (
    <>
      <span aria-hidden="true" className="title-stop" />
      <span className="sr-only">.</span>
    </>
  )
}
