import { useState } from "react";
import type { Collection } from "../../model/types";
import { Link } from "react-router-dom";
import styles from "./CollectionCard.module.css";
import { useGetQuestionsPublicQuery } from "@/entities/Question/api/questionApi";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const { data: questionsData } = useGetQuestionsPublicQuery({
    collection: collection.id,
    page: 1,
    limit: 1,
  });

  const hasImage =
    collection.imageSrc && failedImageSrc !== collection.imageSrc;

  return (
    <Link to={`/collections/${collection.id}`} className={styles.cardLink}>
      <article className={styles.card}>
        <div className={styles.image}>
          {hasImage ? (
            <img
              src={collection.imageSrc!}
              alt={collection.title}
              onError={() => setFailedImageSrc(collection.imageSrc)}
            />
          ) : (
            <span>{collection.company?.title ?? collection.title}</span>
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

            {questionsData && (
              <span className={styles.questions}>
                {questionsData.total} вопросов
              </span>
            )}
          </div>

          <div className={styles.specializations}>
            {collection.specializations.map((item) => (
              <span key={item.id}>{item.title}</span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}