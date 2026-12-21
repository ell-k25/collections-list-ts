import { Skeleton } from "@/shared/ui/Skeleton";
import styles from "./QuestionDetailsPageSkeleton.module.css";
import { QuestionHeaderSkeleton } from "@/entities/Question/ui/QuestionHeader/QuestionHeaderSkeleton";
import { QuestionNavigationSkeleton } from "@/entities/Question/ui/QuestionNavigation/QuestionNavigationSkeleton";
import { QuestionContentSkeleton } from "@/entities/Question/ui/QuestionContent/QuestionContentSkeleton";
import { QuestionDetailsSidebarSkeleton } from "@/entities/Question/ui/QuestionDetailsSidebar/QuestionDetailsSidebarSkeleton";

export function QuestionDetailsPageSkeleton() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.backButton} aria-hidden="true">
          <Skeleton width={16} height={16} />
          <Skeleton width={45} height={14} />
        </div>

        <div className={styles.content}>
          <section className={styles.questionsColumn}>
            <QuestionHeaderSkeleton />
            <QuestionNavigationSkeleton />
            <QuestionContentSkeleton />
          </section>

          <aside className={styles.sidebarColumn}>
            <QuestionDetailsSidebarSkeleton />
          </aside>
        </div>
      </div>
    </main>
  );
}
