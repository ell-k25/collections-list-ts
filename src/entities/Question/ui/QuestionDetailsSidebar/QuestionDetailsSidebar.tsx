import type { Question } from "../../model/types";
import styles from "./QuestionDetailsSidebar.module.css";

interface QuestionDetailsSidebarProps {
  question: Question;
}

export function QuestionDetailsSidebar({
  question,
}: QuestionDetailsSidebarProps) {
  const skills = question.questionSkills ?? [];

  return (
    <section className={styles.sidebarCard}>
      <div className={styles.section}>
        <h3>Уровень:</h3>

        <div className={styles.badges}>
          <div className={styles.badge}>
            Рейтинг
            <span>{question.rate}</span>
          </div>

          <div className={styles.badge}>
            Сложность
            <span>{question.complexity}</span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3>Навыки:</h3>

        <div className={styles.tags}>
          {skills.length > 0 ? (
            skills.map((skill) => (
              <span key={skill.id} className={styles.tag}>
                {skill.title}
              </span>
            ))
          ) : (
            <span className={styles.empty}>Навыки не указаны</span>
          )}
        </div>
      </div>

      <div className={styles.section}>
        <h3>Ключевые слова:</h3>

        <div className={styles.keywords}>
          {question.keywords?.map((keyword) => (
            <span key={keyword}>#{keyword}</span>
          ))}
        </div>
      </div>

      {question.createdBy && (
        <div className={styles.authorName}>
          Автор: <span className={styles.authorName}>{question.createdBy.username}</span>
        </div>
      )}
    </section>
  );
}