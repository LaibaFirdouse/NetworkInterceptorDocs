export default function Hero() {
  return (
    <section className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1 className="fw-bold">Network Interceptor Pro</h1>
          <p className="lead">
            Browser-level network interception for API mocking,
            testing, and failure simulation.
          </p>
          <p className="text-muted">
            Runs as a Chrome Extension. This page is for documentation
            and demos only.
          </p>

          <a
            href="https://github.com/your-username/network-interceptor-pro"
            className="btn btn-primary me-2"
          >
            View on GitHub
          </a>
        </div>

        <div className="col-md-6 text-muted">
          {/* Screenshot placeholder */}
          <div className="border rounded p-4 text-center">
            Extension UI Screenshot
          </div>
        </div>
      </div>
    </section>
  )
}
