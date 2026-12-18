import { QuestionCardSkeleton } from '../QuestionCard/QuestionCardSkeleton';
import styles from './QuestionsListSkeleton.module.css';

const SKELETON_COUNT = 10;

export function QuestionsListSkeleton() {
  return (
    <div className={styles.list} aria-hidden="true">
      {Array.from({ length: SKELETON_COUNT }, (_, index) => (
        <QuestionCardSkeleton key={index} />
      ))}
    </div>
  );
}
