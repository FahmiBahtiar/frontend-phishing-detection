'use client';

import { useState } from 'react';
import UrlForm from '../components/UrlForm';
import ResultCard from '../components/ResultCard';

interface URLCheckOutput {
  url: string;
  prediction: number;
  label: string;
  probability: number;
  message: string;
  features_extracted: Record<string, number | string | Record<string, any>>;
}

export default function Home() {
  const [result, setResult] = useState<URLCheckOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (url: string) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/check-url`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze URL. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container" style={{ paddingBottom: '4rem' }}>
      <header style={{
        textAlign: 'center',
        padding: '6rem 0 4rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        position: 'relative'
      }}>
        {/* Decorative Grid or glow can stay in CSS */}
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), #4f46e5)',
          width: '80px',
          height: '80px',
          borderRadius: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1rem',
          boxShadow: '0 20px 40px -10px var(--primary-glow)',
          transform: 'rotate(-5deg)'
        }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          letterSpacing: '-0.03em',
          marginBottom: '0',
          background: 'linear-gradient(to right, #fff, #94a3b8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Phishing<span style={{ color: 'var(--primary)', WebkitTextFillColor: 'var(--primary)' }}>Detection</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '540px', lineHeight: '1.6' }}>
          Real-time AI analysis to identify malicious URLs. <br />
          <span style={{ color: 'var(--text-main)', opacity: 0.8 }}>Secure your browsing instantly.</span>
        </p>
      </header>

      <UrlForm onAnalyze={handleAnalyze} isLoading={loading} />

      {error && (
        <div className="glass-card" style={{ padding: '1.5rem', marginTop: '2rem', borderLeft: '4px solid var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}>
          <h3 style={{ color: 'var(--danger)', marginBottom: '0.5rem' }}>Analysis Failed</h3>
          <p>{error}</p>
        </div>
      )}

      {result && <ResultCard data={result} />}
    </main>
  );
}
