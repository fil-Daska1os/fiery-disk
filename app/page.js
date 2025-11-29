'use client';

import { useState, useEffect } from 'react';
import { useFeedManager } from './hooks/useFeedManager';
import AddFeed from './components/AddFeed';
import ArticleGrid from './components/ArticleGrid';
import styles from './page.module.css';

export default function Home() {
  const { feeds, addFeed, removeFeed, isLoaded } = useFeedManager();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;

    const fetchAllFeeds = async () => {
      if (feeds.length === 0) {
        setArticles([]);
        return;
      }

      setLoading(true);
      try {
        const feedPromises = feeds.map(async (url) => {
          try {
            const res = await fetch(`/api/feed?url=${encodeURIComponent(url)}`);
            if (!res.ok) return null;
            const data = await res.json();
            return data.items.map(item => ({
              article: item,
              source: data.title,
              isoDate: item.isoDate || item.pubDate
            }));
          } catch (e) {
            console.error(`Error fetching ${url}`, e);
            return null;
          }
        });

        const results = await Promise.all(feedPromises);
        const allArticles = results
          .flat()
          .filter(Boolean)
          .sort((a, b) => new Date(b.isoDate) - new Date(a.isoDate));

        setArticles(allArticles);
      } catch (error) {
        console.error('Error fetching feeds', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllFeeds();
  }, [feeds, isLoaded]);

  return (
    <main className={styles.main}>
      <header className={`glass-header ${styles.header}`}>
        <div className="container">
          <div className={styles.headerContent}>
            <h1 className={styles.title}>RSS Reader</h1>
            <div className={styles.stats}>
              <span>{feeds.length} Feeds</span>
              <span className={styles.divider}>•</span>
              <span>{articles.length} Stories</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <div className={styles.controls}>
          <AddFeed onAdd={addFeed} />

          {feeds.length > 0 && (
            <div className={styles.feedList}>
              {feeds.map(feed => (
                <div key={feed} className={styles.feedChip}>
                  <span className={styles.feedUrl}>{new URL(feed).hostname}</span>
                  <button onClick={() => removeFeed(feed)} className={styles.removeBtn}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Syncing your feeds...</p>
          </div>
        ) : (
          <ArticleGrid articles={articles} />
        )}
      </div>
    </main>
  );
}
