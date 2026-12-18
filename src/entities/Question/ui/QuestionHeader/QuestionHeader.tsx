import type { Question } from "../../model/types";
import styles from "./QuestionHeader.module.css";

interface QuestionHeaderProps {
  question: Question;
}

export function QuestionHeader({ question }: QuestionHeaderProps) {
  const skill = question.questionSkills?.[0];
  const imageSrc = question.imageSrc || skill?.imageSrc;

  return (
    <section className={styles.header}>
      <div className={styles.image}>
        {imageSrc ? (
          <img src={imageSrc} alt={skill?.title || "Навык"} />
        ) : (
          <span>{skill?.title || "Навык"}</span>
        )}
      </div>

      <div className={styles.info}>
        <h1>{question.title}</h1>

        {question.description && <p>{question.description}</p>}
      </div>
    </section>
  );
}