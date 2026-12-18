import type { Collection } from "../../model/types";

import styles from "./CollectionSidebar.module.css";

interface CollectionSidebarProps {
  collection: Collection;
}

export function CollectionSidebar({ collection }: CollectionSidebarProps) {
return (
  <aside className={styles.sidebar}>
    <section className={styles.group}>
      <span className={styles.label}>Специализация</span>

      <div className={styles.tags}>
        {collection.specializations.length > 0 ? (
          collection.specializations.map((item) => (
            <span className={styles.tag} key={item.id}>
              {item.title}
            </span>
          ))
        ) : (
          <span className={styles.empty}>Не указаны</span>
        )}
      </div>
    </section>

    <section className={styles.group}>
      <span className={styles.label}>Доступ</span>

      <div className={styles.tags}>
        <span className={styles.tag}>
          {collection.isFree ? "Для всех" : "Для участников"}
        </span>
      </div>
    </section>

    <section className={styles.group}>
      <span className={styles.label}>Компания</span>

      <div className={styles.tags}>
        <span className={styles.tag}>
          {collection.company?.title ?? "Не указана"}
        </span>
      </div>
    </section>

    <div className={styles.author}>
      <span>Автор:</span>
      <span className={styles.authorName}>
        {collection.createdBy?.username ?? "Не указан"}
      </span>
    </div>

    <section className={styles.group}>
      <span className={styles.label}>Количество вопросов</span>

      <div className={styles.tags}>
        <span className={styles.count}>
          {collection.questionsCount}
        </span>
      </div>
    </section>

    <section className={styles.group}>
      <span className={styles.label}>Ключевые слова</span>

      <div className={styles.keywords}>
        {collection.keywords.length > 0 ? (
          collection.keywords.map((keyword) => (
            <span className={styles.keyword} key={keyword}>
              #{keyword}
            </span>
          ))
        ) : (
          <span className={styles.empty}>Не указаны</span>
        )}
      </div>
    </section>
  </aside>
);
}
