import { useEffect, useState } from "react";
import type { SetStateAction } from "react";
import { useSearchParams } from "react-router-dom";

import { useGetQuestionsPublicQuery } from "@/entities/Question";
import { useGetSpecializationsQuery } from "@/entities/Specialization";
import { useGetSkillsQuery } from "@/entities/Skills";

import type { QuestionFilters } from "@/entities/Question/model/types";

import { QuestionsList } from "@/entities/Question/ui/QuestionsList/QuestionsList";
import { QuestionsListSkeleton } from "@/entities/Question/ui/QuestionsList/QuestionsListSkeleton";
import { Pagination } from "@/shared/ui/pagination";
import { QuestionsSidebar } from "@/widgets/QuestionsSidebar/ui/QuestionsSidebar";
import { PaginationSkeleton } from "@/shared/ui/pagination";
import { QuestionsSidebarSkeleton } from "@/widgets/QuestionsSidebar/ui/QuestionsSidebarSkeleton";

import { useOutletContext } from "react-router-dom";
import styles from "./QuestionsListPage.module.css";


const QUESTIONS_LIMIT = 10;

const parseArrayParam = (value: string | null): number[] => {
  if (!value) return [];

  return value
    .split(",")
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);
};

const parseFilters = (params: URLSearchParams): QuestionFilters => ({
  titleOrDescription: params.get("titleOrDescription") ?? "",
  specializationId: parseArrayParam(params.get("specializationId")),
  skills: parseArrayParam(params.get("skills")),
  complexity: parseArrayParam(params.get("complexity")),
  rate: parseArrayParam(params.get("rate")),
});

const parsePage = (value: string | null): number => {
  const page = Number(value);

  return Number.isInteger(page) && page > 0 ? page : 1;
};

interface MainLayoutContext {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
}

export function QuestionsListPage() {
  const { isSidebarOpen, closeSidebar } = useOutletContext<MainLayoutContext>();

  const [searchParams, setSearchParams] = useSearchParams();

  const filters = parseFilters(searchParams);
  const page = parsePage(searchParams.get("page"));

  const [debouncedSearch, setDebouncedSearch] = useState(
    filters.titleOrDescription,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.titleOrDescription);
    }, 700);

    return () => clearTimeout(timer);
  }, [filters.titleOrDescription]);

  const activeFilters = {
    ...filters,
    titleOrDescription: debouncedSearch,
  };

  const {
    currentData: questionsData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQuestionsPublicQuery({
    ...activeFilters,
    page,
    limit: QUESTIONS_LIMIT,
  });

  const {
    data: specializations = [],
    isLoading: specializationsLoading,
    isError: specializationsError,
    refetch: refetchSpecializations,
  } = useGetSpecializationsQuery();

  const {
    data: skills = [],
    isLoading: skillsLoading,
    isError: skillsError,
    refetch: refetchSkills,
  } = useGetSkillsQuery();

  const questions = questionsData?.data ?? [];
  const total = questionsData?.total ?? 0;
  const totalPages = Math.ceil(total / QUESTIONS_LIMIT);

  const handleFiltersChange = (update: SetStateAction<QuestionFilters>) => {
    setSearchParams(
      (currentParams) => {
        const currentFilters = parseFilters(currentParams);

        const nextFilters =
          typeof update === "function" ? update(currentFilters) : update;
        const params = new URLSearchParams(currentParams);

        const setArrayParam = (key: string, values: number[]) => {
          if (values.length > 0) {
            params.set(key, values.join(","));
          } else {
            params.delete(key);
          }
        };

        if (nextFilters.titleOrDescription.trim()) {
          params.set(
            "titleOrDescription",
            nextFilters.titleOrDescription.trim(),
          );
        } else {
          params.delete("titleOrDescription");
        }

        setArrayParam("specializationId", nextFilters.specializationId);
        setArrayParam("skills", nextFilters.skills);

        setArrayParam("complexity", nextFilters.complexity);
        setArrayParam("rate", nextFilters.rate);

        params.set("page", "1");

        return params;
      },
      { replace: true },
    );
  };

  const handleResetFilters = () => {
    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      [
        "page",
        "titleOrDescription",
        "specializationId",
        "skills",
        "complexity",
        "rate",
      ].forEach((key) => params.delete(key));

      return params;
    });
  };

  const filtersLoading = specializationsLoading || skillsLoading;
  const filtersError = specializationsError || skillsError;

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <section className={styles.questionsColumn}>
          <h1 className={styles.pageTitle}>База вопросов</h1>

          {isLoading || (isFetching && !questionsData && !isError) ? (
            <QuestionsListSkeleton />
          ) : isError ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateContent}>
                <h3>Не удалось загрузить вопросы.</h3>
                <p>Проверьте подключение к интернету и попробуйте ещё раз.</p>
                <button
                  type="button"
                  className={styles.resetButton}
                  onClick={() => refetch()}
                  disabled={isFetching}
                >
                  Повторить
                </button>
              </div>
            </div>
          ) : questions.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateContent}>
                {total === 0 ? (
                  <>
                    <h3>К сожалению, по запросу ничего не найдено.</h3>
                    <p>
                      Попробуйте изменить запрос или воспользуйтесь нашими
                      категориями.
                    </p>
                    <button
                      type="button"
                      className={styles.resetButton}
                      onClick={handleResetFilters}
                    >
                      Сбросить фильтр
                    </button>
                  </>
                ) : (
                  <>
                    <h3>На этой странице вопросов нет.</h3>
                    <p>Попробуйте вернуться на первую страницу.</p>
                    <button
                      type="button"
                      className={styles.resetButton}
                      onClick={() => {
                        setSearchParams((currentParams) => {
                          const params = new URLSearchParams(currentParams);
                          params.delete("page");
                          return params;
                        });
                      }}
                    >
                      На первую страницу
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className={styles.questionsContainer}>
              <QuestionsList
                questions={questions}
                navigationState={{
                  source: "questions",
                  page,
                  limit: QUESTIONS_LIMIT,
                  total,
                  filters: activeFilters,
                  questionIds: questions.map((question) => question.id),
                }}
              />
            </div>
          )}

          {!isError && (isLoading || isFetching || totalPages > 1) && (
            <div className={styles.paginationWrapper}>
              {isLoading || isFetching ? (
                <PaginationSkeleton />
              ) : (
                <Pagination
                  currentPage={page}
                  total={totalPages}
                  onClickPage={(nextPage) => {
                    setSearchParams((currentParams) => {
                      const params = new URLSearchParams(currentParams);
                      params.set("page", String(nextPage));
                      return params;
                    });
                  }}
                />
              )}
            </div>
          )}
        </section>

        {isSidebarOpen && (
          <button
            type="button"
            className={styles.sidebarOverlay}
            aria-label="Закрыть фильтры"
            onClick={closeSidebar}
          />
        )}

        <aside
          className={`${styles.sidebarColumn} ${
            isSidebarOpen ? styles.sidebarOpen : ""
          }`}
        >
          {filtersLoading ? (
            <QuestionsSidebarSkeleton />
          ) : filtersError ? (
            <div>
              <p>Не удалось загрузить фильтры.</p>

              {specializationsError && (
                <button className={styles.errorButton} type="button" onClick={() => refetchSpecializations()}>
                  Повторить загрузку специализаций
                </button>
              )}

              {skillsError && (
                <button  className={styles.errorButton} type="button" onClick={() => refetchSkills()}>
                  Повторить загрузку навыков
                </button>
              )}
            </div>
          ) : (
            <QuestionsSidebar
              specializations={specializations}
              skills={skills}
              filters={filters}
              onChange={handleFiltersChange}
            />
          )}
        </aside>
      </div>
    </main>
  );
}
