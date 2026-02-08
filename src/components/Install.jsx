export default function Install() {
  return (
    <section className="container py-5">
      <h2 className="mb-4">Installation</h2>

      <ol>
        <li>Clone the repository</li>
        <li>Build the extension</li>
        <li>Load it via Chrome → Extensions → Load unpacked</li>
      </ol>

      <p className="text-muted">
        Chrome Web Store release planned after stabilization.
      </p>
    </section>
  )
}
