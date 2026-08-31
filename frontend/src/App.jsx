import { useState } from 'react'


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    setError('');
    setShortUrl('');

    if (!url) {
      setError("Please enter a URL.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/shorten`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred");
      }

      setShortUrl(data.shortUrl);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    // Simple visual feedback instead of an alert
    const btn = document.getElementById('copy-btn');
    if (btn) {
      const originalText = btn.innerText;
      btn.innerText = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('copied');
      }, 2000);
    }
  };

  return (
    <div className="app-container">
      <main className="glass-card">
        <h1 className="title">Mini Bitly</h1>
        <p className="subtitle">Shorten your links instantly.</p>

        <div className="input-group">
          <input
            type="text"
            className="url-input"
            placeholder="Enter your long URL here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="btn-primary" onClick={handleShorten} disabled={loading}>
            {loading ? "..." : "Shorten"}
          </button>
        </div>

        {error && <div className="error-msg">{error}</div>}

        {shortUrl && (
          <div className="result-container animate-fade-in">
            <p className="result-label">Your link is ready:</p>
            <div className="result-box">
              <a href={shortUrl} target="_blank" rel="noreferrer" className="short-url">{shortUrl}</a>
              <button id="copy-btn" className="btn-secondary" onClick={handleCopy}>Copy</button>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <button
                className="btn-secondary"
                onClick={() => {
                  setUrl('');
                  setShortUrl('');
                  setError('');
                }}
              >
                Shorten a new link
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Created by Denis</p>
      </footer>
    </div>
  )
}

export default App
