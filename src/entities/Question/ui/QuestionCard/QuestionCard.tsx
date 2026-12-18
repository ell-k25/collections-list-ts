import { useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Question, QuestionNavigationState } from "../../model/types";

import arrowOpen from "@/shared/assets/images/icons/accordeon-down.png";
import arrowClose from "@/shared/assets/images/icons/accordeon-up.png";

import styles from "./QuestionCard.module.css";
import { RichAnswer } from "../RichAnswer/RichAnswer";

interface QuestionCardProps {
  question: Question;
  navigationState?: QuestionNavigationState;
}

export function QuestionCard({
  question,
  navigationState,
}: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();

  const toggleAnswer = () => {
    setIsOpen((prev) => !prev);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleDetails = () => {
    setIsMenuOpen(false);

    navigate(`/questions/${question.id}`, {
      state: navigationState,
    });
  };

  return (
    <article className={styles.card}>
      <button
        className={styles.question}
        onClick={toggleAnswer}
        type="button"
        aria-expanded={isOpen}
      >
        <span className={styles.title}>{question.title}</span>

        <img
          className={styles.arrow}
          src={isOpen ? arrowClose : arrowOpen}
          alt={isOpen ? "Свернуть" : "Развернуть"}
        />
      </button>

      {isOpen && (
        <div className={styles.details}>
          <div className={styles.meta}>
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

            <div className={styles.menuWrapper}>
              <button
                className={styles.menuButton}
                type="button"
                aria-label="Открыть меню вопроса"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
              >
                ⋮
              </button>

              {isMenuOpen && (
                <div className={styles.dropdownMenu}>
                  <button
                    className={styles.menuItem}
                    type="button"
                    onClick={handleDetails}
                  >
                    Подробнее
                  </button>

                  <button
                    className={styles.menuItem}
                    type="button"
                    disabled
                  >
                    Изучено
                  </button>

                  <button
                    className={styles.menuItem}
                    type="button"
                    disabled
                  >
                    Заново
                  </button>

                  <button
                    className={styles.menuItem}
                    type="button"
                    disabled
                  >
                    Избранное
                  </button>
                </div>
              )}
            </div>
          </div>

          {question.imageSrc && (
            <img
              className={styles.exampleImage}
              src={question.imageSrc}
              alt="Пример кода"
            />
          )}

          {question.code && (
            <pre className={styles.code}>
              <code>{question.code}</code>
            </pre>
          )}

          {question.longAnswer && (
            <div className={styles.answer}>
              <RichAnswer content={question.longAnswer} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}