import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

import {
  useGetQuestionByIdPublicQuery,
  useLazyGetQuestionsPublicQuery,
} from "@/entities/Question/api/questionApi";

import type { QuestionNavigationState } from "@/entities/Question/model/types";

import { QuestionHeader } from "@/entities/Question/ui/QuestionHeader/QuestionHeader";
import { QuestionNavigation } from "@/entities/Question/ui/QuestionNavigation/QuestionNavigation";
import { QuestionContent } from "@/entities/Question/ui/QuestionContent/QuestionContent";
import { QuestionDetailsSidebar } from "@/entities/Question/ui/QuestionDetailsSidebar/QuestionDetailsSidebar";

import { QuestionHeaderSkeleton } from "@/entities/Question/ui/QuestionHeader/QuestionHeaderSkeleton";
import { QuestionNavigationSkeleton } from "@/entities/Question/ui/QuestionNavigation/QuestionNavigationSkeleton";
import { QuestionContentSkeleton } from "@/entities/Question/ui/QuestionContent/QuestionContentSkeleton";
import { QuestionDetailsSidebarSkeleton } from "@/entities/Question/ui/QuestionDetailsSidebar/QuestionDetailsSidebarSkeleton";

import styles from "./QuestionDetailsPage.module.css";
import caretLeft from "@/shared/assets/images/icons/caretLeft.png";
import { Skeleton } from "@/shared/ui/Skeleton";

interface MainLayoutContext {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
}

export function QuestionDetailsPage() {
  const { isSidebarOpen, closeSidebar } = useOutletContext<MainLayoutContext>();

  const { questionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [navigationError, setNavigationError] = useState(false);

  const id = Number(questionId);
  const skip = !questionId || !Number.isInteger(id) || id <= 0;

  const navigationState = location.state as QuestionNavigationState | null;

  const {
    currentData: question,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQuestionByIdPublicQuery(id, { skip });

  const [getQuestions, { isFetching: isFetchingPage }] =
    useLazyGetQuestionsPublicQuery();

  const questionIds = navigationState?.questionIds ?? [];
  const currentIndex = questionIds.indexOf(id);

  const isQuestionsSource = navigationState?.source === "questions";

  const canGoPrevious =
    currentIndex > 0 ||
    (isQuestionsSource && navigationState.page > 1 && currentIndex === 0);

  const canGoNext =
    currentIndex >= 0 &&
    (currentIndex < questionIds.length - 1 ||
      (isQuestionsSource &&
        navigationState.page * navigationState.limit < navigationState.total));

  const handleBack = () => {
    if (navigationState?.source === "collection") {
      navigate(`/collections/${navigationState.collectionId}`);
      return;
    }

    if (navigationState?.source === "questions") {
      const params = new URLSearchParams();

      const { filters, page } = navigationState;

      if (filters.titleOrDescription.trim()) {
        params.set("titleOrDescription", filters.titleOrDescription);
      }

      if (filters.specializationId.length) {
        params.set("specializationId", filters.specializationId.join(","));
      }

      if (filters.skills.length) {
        params.set("skills", filters.skills.join(","));
      }

      if (filters.complexity.length) {
        params.set("complexity", filters.complexity.join(","));
      }

      if (filters.rate.length) {
        params.set("rate", filters.rate.join(","));
      }

      if (page > 1) {
        params.set("page", String(page));
      }

      navigate(`/questions?${params.toString()}`);
      return;
    }

    navigate("/questions");
  };

  const handleQuestionNavigate = async (direction: "previous" | "next") => {
    if (!navigationState || currentIndex === -1 || isFetchingPage) {
      return;
    }

    setNavigationError(false);

    const targetIndex =
      direction === "previous" ? currentIndex - 1 : currentIndex + 1;

    const targetId = questionIds[targetIndex];

    if (targetId !== undefined) {
      navigate(`/questions/${targetId}`, {
        state: navigationState,
      });
      return;
    }

    if (navigationState.source === "collection") {
      return;
    }

    const targetPage =
      direction === "next"
        ? navigationState.page + 1
        : navigationState.page - 1;

    try {
      const result = await getQuestions({
        ...navigationState.filters,
        page: targetPage,
        limit: navigationState.limit,
      }).unwrap();

      const nextQuestionIds = result.data.map((item) => item.id);

      if (nextQuestionIds.length === 0) {
        setNavigationError(true);
        return;
      }

      const targetQuestionId =
        direction === "next"
          ? nextQuestionIds[0]
          : nextQuestionIds[nextQuestionIds.length - 1];

      const nextNavigationState: QuestionNavigationState = {
        ...navigationState,
        page: targetPage,
        questionIds: nextQuestionIds,
      };

      navigate(`/questions/${targetQuestionId}`, {
        state: nextNavigationState,
      });
    } catch {
      setNavigationError(true);
    }
  };

  if (skip) {
    return <p>Некорректный ID вопроса.</p>;
  }

  if (isLoading || (isFetching && !question)) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.backButton}>
            <Skeleton width={70} height={18} />
          </div>

          <div className={styles.content}>
            <section className={styles.questionsColumn}>
              <QuestionHeaderSkeleton />

              <QuestionNavigationSkeleton />

              <QuestionContentSkeleton />
            </section>

            {isSidebarOpen && (
              <button
                type="button"
                className={styles.sidebarOverlay}
                aria-label="Закрыть боковую панель"
                onClick={closeSidebar}
              />
            )}

            <aside
              className={`${styles.sidebarColumn} ${
                isSidebarOpen ? styles.sidebarOpen : ""
              }`}
            >
              <QuestionDetailsSidebarSkeleton />
            </aside>
          </div>
        </div>
      </main>
    );
  }

  if (isError || !question) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <p>
            Не удалось загрузить вопрос. Возможно, он не существует или временно
            недоступен.
          </p>

          <button type="button" onClick={() => refetch()} disabled={isFetching}>
            Повторить загрузку
          </button>

          <button type="button" onClick={handleBack}>
            Вернуться назад
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <button
          type="button"
          className={styles.backButton}
          onClick={handleBack}
        >
          <img src={caretLeft} alt="" />
          Назад
        </button>

        <div className={styles.content}>
          <section className={styles.questionsColumn}>
            <QuestionHeader question={question} />

            <QuestionNavigation
              hasPrevious={canGoPrevious}
              hasNext={canGoNext}
              onPrevious={() => handleQuestionNavigate("previous")}
              onNext={() => handleQuestionNavigate("next")}
              loading={isFetching || isFetchingPage}
            />

            {navigationError && (
              <p>Не удалось загрузить соседний вопрос. Попробуйте ещё раз.</p>
            )}

            <QuestionContent question={question} />
          </section>

          {isSidebarOpen && (
            <button
              type="button"
              className={styles.sidebarOverlay}
              aria-label="Закрыть боковую панель"
              onClick={closeSidebar}
            />
          )}

          <aside
            className={`${styles.sidebarColumn} ${
              isSidebarOpen ? styles.sidebarOpen : ""
            }`}
          >
            <QuestionDetailsSidebar question={question} />
          </aside>
        </div>
      </div>
    </main>
  );
}
