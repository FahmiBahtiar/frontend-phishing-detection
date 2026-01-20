'use client';

import { useState } from 'react';
import styles from './ResultCard.module.css';

interface URLCheckOutput {
    url: string;
    prediction: number;
    label: string;
    probability: number;
    message: string;
    features_extracted: Record<string, number | string | Record<string, any>>;
}

interface ResultCardProps {
    data: URLCheckOutput;
}

export default function ResultCard({ data }: ResultCardProps) {
    const isPhishing = data.prediction === -1;
    const [showDetails, setShowDetails] = useState(false);

    // Format probability to percentage
    const confidence = (data.probability * 100).toFixed(1);

    // Filter numeric features for the grid
    const features = Object.entries(data.features_extracted).filter(([key, value]) => {
        // Exclude complex objects if any (like url_info which is a dict)
        // Adjust based on actual backend response structure
        // Backend 'details' has simple key-values for the 25 features + url_info
        return typeof value === 'number' && key !== 'prediction'; // prediction isn't in details usually but just in case
    });

    return (
        <div className={`glass-card ${styles.card} ${isPhishing ? styles.phishing : styles.safe}`}>
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <span className={styles.label}>Analysis Result</span>
                    <h2 className={`${styles.verdict} ${isPhishing ? styles.verdictPhishing : styles.verdictSafe}`}>
                        {isPhishing ? (
                            <>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                    <line x1="12" y1="9" x2="12" y2="13"></line>
                                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                                </svg>
                                PHISHING
                            </>
                        ) : (
                            <>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                                LEGITIMATE
                            </>
                        )}
                    </h2>
                </div>
                <div className={styles.scoreGroup}>
                    <div className={styles.scoreValue} style={{ color: isPhishing ? 'var(--danger)' : 'var(--safe)' }}>
                        {confidence}%
                    </div>
                    <span className={styles.scoreLabel}>Confidence Score</span>
                </div>
            </div>

            <p className={styles.message}>{data.message}</p>

            <div className={styles.detailsSection}>
                <div className={styles.detailsHeader} onClick={() => setShowDetails(!showDetails)}>
                    <h3 className={styles.detailsTitle}>Feature Analysis Details</h3>
                    <svg
                        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        style={{ transform: showDetails ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
                    >
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>

                {showDetails && (
                    <div className={`${styles.grid} animate-fade-in`}>
                        {features.map(([key, value]) => {
                            const val = value as number;
                            let valClass = styles.valNuetral;
                            if (val === 1) valClass = styles.valSafe;
                            if (val === -1) valClass = styles.valDanger;

                            // 0 is usually suspicious/neutral

                            return (
                                <div key={key} className={styles.featureItem}>
                                    <span className={styles.featureName}>{key}</span>
                                    <span className={`${styles.featureValue} ${valClass}`}>{val}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
