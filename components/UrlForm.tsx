'use client';

import { useState } from 'react';
import styles from './UrlForm.module.css';

interface UrlFormProps {
    onAnalyze: (url: string) => Promise<void>;
    isLoading: boolean;
}

export default function UrlForm({ onAnalyze, isLoading }: UrlFormProps) {
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url) {
            setError('Please enter a URL');
            return;
        }

        // Simple validation
        if (!url.startsWith('http') && !url.includes('.')) {
            setError('Please enter a valid URL (e.g., google.com)');
            return;
        }

        setError('');
        await onAnalyze(url);
    };

    return (
        <form onSubmit={handleSubmit} className={`glass-card ${styles.formContainer}`}>
            <div className={styles.inputGroup}>
                <label htmlFor="url-input" className={styles.label}>
                    Enter URL to inspect
                </label>
                <div className={styles.inputWrapper}>
                    <input
                        id="url-input"
                        type="text"
                        className={styles.input}
                        placeholder="example.com/payment-login"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={isLoading}
                        autoComplete="off"
                    />
                    <button
                        type="submit"
                        className={styles.submitBtn}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <div className="spinner" style={{ width: '1rem', height: '1rem', borderWidth: '2px' }}></div>
                                Analyzing...
                            </>
                        ) : (
                            <>
                                Analyze
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14"></path>
                                    <path d="M12 5l7 7-7 7"></path>
                                </svg>
                            </>
                        )}
                    </button>
                </div>
                {error && (
                    <div className={styles.error}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        {error}
                    </div>
                )}
            </div>
        </form>
    );
}
