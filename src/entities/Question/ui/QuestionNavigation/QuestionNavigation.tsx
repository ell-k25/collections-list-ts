import styles from "./QuestionNavigation.module.css";
import arrowAltLeft from "@/shared/assets/images/icons/arrowAltLeft.png";
import arrowAltRight from "@/shared/assets/images/icons/arrowAltRight.png";

interface QuestionNavigationProps {
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  loading: boolean;
}

export function QuestionNavigation({
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
  loading,
}: QuestionNavigationProps) {
  return (
    <nav className={styles.navigation}>
      <button
        type="button"
        className={styles.previousButton}
        disabled={!hasPrevious || loading}
        onClick={onPrevious}
      >
        <img src={arrowAltLeft} alt="" />
        Предыдущий
      </button>

      <button
        type="button"
        className={styles.nextButton}
        disabled={!hasNext || loading}
        onClick={onNext}
      >
        Следующий
        <img src={arrowAltRight} alt="" />
      </button>
    </nav>
  );
}
