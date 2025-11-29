# RSS Reader

A modern, premium RSS reader web application built with Next.js, featuring glassmorphism design, smooth animations, and automatic RSS feed discovery.

## Features

- **Subscribe to Feeds**: Add any RSS feed URL or website URL (automatic discovery)
- **Aggregated View**: Stories from all subscriptions sorted by date
- **Local Persistence**: Subscriptions saved in localStorage
- **Premium UI**: Glassmorphism effects, dark mode, smooth animations

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Usage

1. Enter an RSS feed URL or website URL in the input field
2. Click "Add Feed" to subscribe
3. View aggregated stories from all your feeds
4. Click the × button on feed chips to unsubscribe

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Vanilla CSS with CSS Modules
- **RSS Parsing**: rss-parser
- **Feed Discovery**: cheerio

## License

MIT
