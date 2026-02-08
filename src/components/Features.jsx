const features = [
  {
    title: 'Response Mocking (Data URI)',
    desc: 'Redirect API requests to synthetic JSON responses without a proxy.',
  },
  {
    title: 'Live Network Monitoring',
    desc: 'Observe XHR and fetch traffic using the Chrome DevTools Protocol.',
  },
  {
    title: 'Request Blocking & Header Injection',
    desc: 'Block requests and inject headers using Declarative Net Request.',
  },
  {
    title: 'Network Latency Simulation',
    desc: 'Simulate delayed responses to test loading and UX behavior.',
  },
  {
    title: 'Rules Management & Portability',
    desc: 'Persist and share interception rules as JSON profiles.',
  },
]

export default function Features() {
  return (
    <section className="container py-5">
      <h2 className="mb-4">Features</h2>

      <div className="row g-3">
        {features.map((f) => (
          <div className="col-md-4" key={f.title}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{f.title}</h5>
                <p className="card-text text-muted">{f.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
