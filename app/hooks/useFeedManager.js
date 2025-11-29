'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'rss_feeds';

export function useFeedManager() {
    const [feeds, setFeeds] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const storedFeeds = localStorage.getItem(STORAGE_KEY);
        if (storedFeeds) {
            try {
                setFeeds(JSON.parse(storedFeeds));
            } catch (e) {
                console.error('Failed to parse stored feeds', e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(feeds));
        }
    }, [feeds, isLoaded]);

    const addFeed = (url) => {
        if (!feeds.includes(url)) {
            setFeeds([...feeds, url]);
            return true;
        }
        return false;
    };

    const removeFeed = (url) => {
        setFeeds(feeds.filter((feed) => feed !== url));
    };

    return { feeds, addFeed, removeFeed, isLoaded };
}
