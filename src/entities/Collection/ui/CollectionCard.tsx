import type { Collection } from "../model/types";
import styles from "./CollectionCard.module.css";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  console.log(styles);
  return (
    <article className={styles.card}>
      <div className={styles.image}>
        {collection.imageSrc ? (
          <img src={collection.imageSrc} alt={collection.title} />
        ) : (
          <span>Нет изображения</span>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.tags}>
          {collection.keywords.map((keyword, index) => (
            <span className={styles.tag} key={`${keyword}-${index}`}>
              {keyword}
            </span>
          ))}
        </div>

        <h2 className={styles.title}>{collection.title}</h2>
        <p className={styles.description}>{collection.description}</p>
        <div className={styles.info}>
          <span className={styles.access}>
            {collection.isFree ? "Для всех" : "Для участников"}
          </span>
          <span className={styles.questions}>
            {collection.questionsCount} вопросов
          </span>
        </div>
        <div className={styles.specializations}>
          {collection.specializations.map((item) => (
            <span key={item.id}>{item.title}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
