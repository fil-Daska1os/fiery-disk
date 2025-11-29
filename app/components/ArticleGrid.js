import styles from './ArticleGrid.module.css';
import ArticleCard from './ArticleCard';

export default function ArticleGrid({ articles }) {
    if (!articles || articles.length === 0) {
        return (
            <div className={styles.empty}>
                <p>No articles found. Add some feeds to get started!</p>
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {articles.map((item, index) => (
                <div key={`${item.article.link}-${index}`} className={styles.item} style={{ animationDelay: `${index * 50}ms` }}>
                    <ArticleCard article={item.article} source={item.source} />
                </div>
            ))}
        </div>
    );
}
