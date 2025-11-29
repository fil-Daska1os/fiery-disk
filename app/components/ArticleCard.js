import styles from './ArticleCard.module.css';

export default function ArticleCard({ article, source }) {
    const date = new Date(article.pubDate || article.isoDate).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    // Attempt to find an image
    const image = article.enclosure?.url || article['content:encoded']?.match(/src="([^"]*)"/)?.[1];

    return (
        <a href={article.link} target="_blank" rel="noopener noreferrer" className={styles.card}>
            {image && (
                <div className={styles.imageWrapper}>
                    <img src={image} alt="" className={styles.image} loading="lazy" />
                    <div className={styles.overlay} />
                </div>
            )}
            <div className={styles.content}>
                <div className={styles.meta}>
                    <span className={styles.source}>{source}</span>
                    <span className={styles.date}>{date}</span>
                </div>
                <h3 className={styles.title}>{article.title}</h3>
                <p className={styles.snippet}>
                    {article.contentSnippet?.slice(0, 120)}...
                </p>
            </div>
        </a>
    );
}
