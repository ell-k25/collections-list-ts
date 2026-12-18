import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionNavigationSkeleton.module.css';

export function QuestionNavigationSkeleton() {
  return (
    <nav className={styles.navigation} aria-hidden="true">
      <div className={styles.button}>
        <Skeleton width={20} height={20} />
        <Skeleton width={75} height={16} />
      </div>

      <div className={styles.button}>
        <Skeleton width={75} height={16} />
        <Skeleton width={20} height={20} />
      </div>
    </nav>
  );
}
