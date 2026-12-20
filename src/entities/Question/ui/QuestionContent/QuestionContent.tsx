import { useState } from "react";
import type { Question } from "../../model/types";
import { RichAnswer } from "../RichAnswer/RichAnswer";

import chevronDown from "@/shared/assets/images/icons/chevron-down.png";
import styles from "./QuestionContent.module.css";

interface QuestionContentProps {
  question: Question;
}

export function QuestionContent({ question }: QuestionContentProps) {
  const [isExpanded, setIsExpanded] = useState(false);


  return (
    <>
      <section className={styles.section}>
        <h2>Краткий ответ</h2>

        <div className={styles.answer}>
          <RichAnswer content={question.shortAnswer} />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Развёрнутый ответ</h2>

        <div
          className={`${styles.detailedAnswer} ${
            !isExpanded ? styles.collapsed : ""
          }`}
        >
          <RichAnswer content={question.longAnswer} />
        </div>

        {question.longAnswer && (
          <button
            type="button"
            className={styles.expandButton}
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            {isExpanded ? "Свернуть" : "Развернуть"}
            <img
              src={chevronDown}
              alt=""
              className={`${styles.chevron} ${
                isExpanded ? styles.chevronRotated : ""
              }`}
            />
          </button>
        )}
      </section>
    </>
  );
}
