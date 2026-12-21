import { QuestionsListSkeleton } from "@/entities/Question/ui/QuestionsList/QuestionsListSkeleton";
import { PaginationSkeleton } from "@/shared/ui/pagination";
import { QuestionsSidebarSkeleton } from "@/widgets/QuestionsSidebar/ui/QuestionsSidebarSkeleton";

import styles from "./QuestionsListPageSkeleton.module.css";
export function QuestionsListPageSkeleton() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <section className={styles.questionsColumn}>
          <h1 className={styles.pageTitle}>База вопросов</h1>

          <QuestionsListSkeleton />

          <div className={styles.paginationWrapper}>
            <PaginationSkeleton />
          </div>
        </section>

        <aside className={styles.sidebarColumn}>
          <QuestionsSidebarSkeleton />
        </aside>
      </div>
    </main>
  );
}
