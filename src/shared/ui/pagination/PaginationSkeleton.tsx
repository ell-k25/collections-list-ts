import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './PaginationSkeleton.module.css';

export function PaginationSkeleton() {
  return (
    <div className={styles.pagination} aria-hidden="true">
      {Array.from({ length: 7 }, (_, index) => (
        <Skeleton key={index} width={28} height={28} />
      ))}
    </div>
  );
}
