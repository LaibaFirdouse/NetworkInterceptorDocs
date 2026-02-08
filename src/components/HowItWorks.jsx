export default function HowItWorks() {
  return (
    <section className="container py-5">
      <h2 className="mb-4">How it works</h2>

      <pre className="bg-light p-3 rounded">
{`Browser Tab
   ↓
Chrome DevTools Protocol
   ↓
Interceptor Engine
   ↓
DNR Rules / Data URI Redirects
   ↓
Frontend Application`}
      </pre>

      <ul className="mt-3">
        <li>Manifest V3 Chrome Extension</li>
        <li>No application source code access</li>
        <li>No local proxy required</li>
      </ul>
    </section>
  )
}
