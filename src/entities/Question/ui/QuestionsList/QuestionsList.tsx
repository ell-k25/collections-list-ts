import type { Question, QuestionNavigationState } from "../../model/types";

import { QuestionCard } from "../QuestionCard/QuestionCard";

import styles from "./QuestionsList.module.css";

interface QuestionsListProps {
  questions: Question[];
  navigationState?: QuestionNavigationState;
}

export function QuestionsList({
  questions,
  navigationState,
}: QuestionsListProps) {
  const questionIds =
    navigationState?.questionIds ?? questions.map((question) => question.id);

  return (
    <div className={styles.list}>
      {questions.map((question) => (
        <QuestionCard
          key={question.id}
          question={question}
          navigationState={
            navigationState
              ? {
                  ...navigationState,
                  questionIds,
                }
              : undefined
          }
        />
      ))}
    </div>
  );
}
