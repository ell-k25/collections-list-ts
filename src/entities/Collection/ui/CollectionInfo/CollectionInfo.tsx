import { useState } from "react";
import type { Collection } from "../../model/types";
import styles from "./CollectionInfo.module.css";

interface CollectionInfoProps {
  collection: Collection;
}

export function CollectionInfo({ collection }: CollectionInfoProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const hasImage =
    collection.imageSrc && failedImageSrc !== collection.imageSrc;

  return (
    <section className={styles.info}>
      <div className={styles.imageWrapper}>
        {hasImage ? (
          <img
            className={styles.image}
            src={collection.imageSrc!}
            alt={collection.title}
            onError={() => setFailedImageSrc(collection.imageSrc)}
          />
        ) : (
          <span className={styles.imagePlaceholder}>{collection.company?.title ?? collection.title}</span>
        )}
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>{collection.title}</h1>
        <p className={styles.description}>{collection.description}</p>
      </div>
    </section>
  );
}