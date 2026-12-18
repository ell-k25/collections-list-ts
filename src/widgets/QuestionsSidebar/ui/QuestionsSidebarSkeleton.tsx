
import { Skeleton } from '@/shared/ui/Skeleton';
import styles from './QuestionsSidebarSkeleton.module.css';

function FilterGroupSkeleton({
  titleWidth,
  optionWidths,
}: {
  titleWidth: number;
  optionWidths: number[];
}) {
  return (
    <div className={styles.filterGroup}>
      <Skeleton width={titleWidth} height={16} />

      <div className={styles.filterOptions}>
        {optionWidths.map((width, index) => (
          <Skeleton
            key={index}
            width={width}
            height={28}
            className={styles.filterButton}
          />
        ))}
      </div>
    </div>
  );
}

export function QuestionsSidebarSkeleton() {
  return (
    <aside className={styles.sidebar} aria-hidden="true">
      <Skeleton width="100%" height={44} className={styles.search} />

      <FilterGroupSkeleton
        titleWidth={110}
        optionWidths={[115, 95, 130, 100, 85]}
      />

      <FilterGroupSkeleton
        titleWidth={65}
        optionWidths={[75, 95, 110, 85, 100, 90, 115, 80]}
      />

      <FilterGroupSkeleton
        titleWidth={145}
        optionWidths={[100, 120, 95]}
      />

      <FilterGroupSkeleton
        titleWidth={65}
        optionWidths={[28, 28, 28, 28, 28]}
      />

      <FilterGroupSkeleton
        titleWidth={55}
        optionWidths={[100, 125, 65]}
      />
    </aside>
  );
}
