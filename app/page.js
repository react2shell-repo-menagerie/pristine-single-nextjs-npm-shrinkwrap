export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 npm-shrinkwrap.json Test (Npm)</h1>
      <p>This application tests the npm-shrinkwrap.json precedence failure scenario.</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Package Versions:</h3>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
{JSON.stringify({
  next: process.env.npm_package_dependencies_next || 'unknown',
  react: process.env.npm_package_dependencies_react || 'unknown',
  'react-dom': process.env.npm_package_dependencies_react_dom || 'unknown',
}, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px', border: '1px solid #ffc107' }}>
        <h2>Test Scenario: FIX FAILURE</h2>
        <p><strong>npm-shrinkwrap.json Takes Precedence</strong></p>
        <ul>
          <li>✓ package.json shows "next": "15.1.9" (safe, after fix applied)</li>
          <li>✗ BUT npm-shrinkwrap.json still has the old vulnerable version 15.1.0 resolved</li>
          <li>✗ npm-shrinkwrap.json takes precedence over package-lock.json</li>
          <li>✗ Running <code>npm install</code> uses shrinkwrap, installing vulnerable version</li>
          <li>✗ The vulnerability remains even though package.json looks fixed</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>What Went Wrong:</h2>
        <p>A security fix updated package.json but didn't detect or update npm-shrinkwrap.json.
        Many scanners don't know about shrinkwrap files, which take precedence over package-lock.json.
        This is a common blind spot in security tooling.</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>About npm-shrinkwrap.json:</h2>
        <ul>
          <li>Has the same format as package-lock.json</li>
          <li>Takes precedence when both files exist</li>
          <li>Is included in published npm packages (unlike package-lock.json)</li>
          <li>Often used for library authors to lock dependencies</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Key Test:</h3>
        <p>The fix tool must detect npm-shrinkwrap.json and update it, not just package-lock.json.
        It should recognize that shrinkwrap takes precedence and pins vulnerable versions.</p>
      </div>
    </main>
  )
}
