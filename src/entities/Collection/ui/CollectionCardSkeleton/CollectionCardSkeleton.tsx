import { Skeleton } from '@/shared/ui/Skeleton';

import styles from './CollectionCardSkeleton.module.css';

export function CollectionCardSkeleton() {
  return (
    <div className={styles.card}>
      {/* Изображение */}
      <Skeleton
        width={157}
        height={157}
        className={styles.image}
      />

      {/* Контент */}
      <div className={styles.content}>
        {/* Ключевые слова */}
        <div className={styles.tags}>
          <Skeleton width={75} height={20} />
          <Skeleton width={90} height={20} />
        </div>

        {/* Название */}
        <Skeleton width="65%" height={22} />

        {/* Описание */}
        <div className={styles.description}>
          <Skeleton width="100%" height={13} />
          <Skeleton width="85%" height={13} />
        </div>

        {/* Информация */}
        <div className={styles.info}>
          <Skeleton width={85} height={16} />
          <Skeleton width={100} height={16} />
        </div>

        {/* Специализации */}
        <div className={styles.specializations}>
          <Skeleton width={110} height={15} />
          <Skeleton width={125} height={15} />
        </div>
      </div>
    </div>
  );
}