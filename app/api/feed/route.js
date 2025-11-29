import Parser from 'rss-parser';
import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 });
  }

  const parser = new Parser();

  try {
    // 1. Try to parse as RSS directly
    const feed = await parser.parseURL(url);
    return NextResponse.json(feed);
  } catch (initialError) {
    // 2. If failed, try to discover feed URL from HTML
    try {
      const res = await fetch(url);
      const html = await res.text();
      const $ = cheerio.load(html);

      // Look for RSS/Atom links
      const feedUrl = $('link[type="application/rss+xml"]').attr('href') ||
        $('link[type="application/atom+xml"]').attr('href');

      if (feedUrl) {
        // Handle relative URLs
        const absoluteFeedUrl = new URL(feedUrl, url).href;
        const feed = await parser.parseURL(absoluteFeedUrl);
        return NextResponse.json(feed);
      }

      throw new Error('No feed found');
    } catch (discoveryError) {
      console.error('Error discovering/parsing feed:', discoveryError);
      return NextResponse.json({ error: 'Failed to find or parse feed' }, { status: 500 });
    }
  }
}
