'use client';

import { useState } from 'react';
import styles from './AddFeed.module.css';

export default function AddFeed({ onAdd }) {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setError('');

        try {
            // Validate URL by trying to fetch it first
            const res = await fetch(`/api/feed?url=${encodeURIComponent(url)}`);
            if (!res.ok) throw new Error('Invalid feed URL');

            const success = onAdd(url);
            if (success) {
                setUrl('');
            } else {
                setError('Feed already added');
            }
        } catch (err) {
            setError('Could not validate feed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter RSS Feed URL..."
                    className={styles.input}
                    required
                />
                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? 'Adding...' : 'Add Feed'}
                </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
        </form>
    );
}
