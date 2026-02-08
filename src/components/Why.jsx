export default function Why() {
  return (
    <section className="container py-5">
      <h2 className="mb-4">Why this exists</h2>

      <ul className="list-group">
        <li className="list-group-item">
          Frontend apps have limited control over network behavior
        </li>
        <li className="list-group-item">
          Mock servers and proxies are slow and brittle
        </li>
        <li className="list-group-item">
          Production failures are hard to reproduce locally
        </li>
      </ul>

      <p className="mt-3 fw-semibold">
        This tool moves network control to the browser engine layer.
      </p>
    </section>
  )
}
