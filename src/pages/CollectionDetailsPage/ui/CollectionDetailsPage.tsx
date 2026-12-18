import { useParams } from "react-router-dom";

import { useGetCollectionByIdPublicQuery } from "@/entities/Collection/api/collectionApi";
import { CollectionInfo } from "@/entities/Collection/ui/CollectionInfo/CollectionInfo";
import { CollectionSidebar } from "@/entities/Collection/ui/CollectionSidebar/CollectionSidebar";

import { useGetQuestionsPublicQuery } from "@/entities/Question/api/questionApi";

import styles from "./CollectionDetailsPage.module.css";
import arrowRight from "@/shared/assets/images/icons/arrowRight.png";
import castleIcon from "@/shared/assets/images/icons/castleIcon.png";
import { QuestionsListSkeleton } from "@/entities/Question/ui/QuestionsList/QuestionsListSkeleton";
import { QuestionsList } from "@/entities/Question/ui/QuestionsList/QuestionsList";
import { useState } from "react";
import { Pagination } from "@/shared/ui/pagination";
import { Link } from "react-router-dom";

export function CollectionDetailsPage() {
  const { collectionId } = useParams();

  const [questionsPage, setQuestionsPage] = useState(1);
  const questionsLimit = 10;

  const id = Number(collectionId);
  const skip = !collectionId || !Number.isInteger(id) || id <= 0;

  const {
    data: collection,
    isLoading: collectionLoading,
    isError: collectionError,
  } = useGetCollectionByIdPublicQuery(id, { skip });

  const {
    data: questionsData,
    isLoading: questionsLoading,
    isError: questionsError,
  } = useGetQuestionsPublicQuery(
    {
      collection: id,
      page: questionsPage,
      limit: questionsLimit,
    },
    { skip: skip || !collection || !collection.isFree },
  );

  const {
    data: allQuestionsData,
    isLoading: allQuestionsLoading,
    isError: allQuestionsError,
  } = useGetQuestionsPublicQuery(
    {
      collection: id,
      page: 1,
      limit: questionsData?.total ?? questionsLimit,
    },
    {
      skip: skip || !collection || !collection.isFree || !questionsData?.total,
    },
  );

  const questions = questionsData?.data ?? [];

  const questionsTotalPages = Math.ceil(
    (questionsData?.total ?? 0) / questionsLimit,
  );

  if (skip) {
    return <p>Некорректный ID коллекции</p>;
  }

  if (collectionLoading) {
    return <p>Загрузка коллекции...</p>; // заменить за скелетон страницы
  }

  if (collectionError || !collection) {
    return <p>Не удалось загрузить коллекцию</p>;
  }

  const allQuestionIds =
    allQuestionsData?.data.map((question) => question.id) ?? [];

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.mainColumn}>
            <CollectionInfo collection={collection} />

            <div className={styles.questionsColumn}>
              <div className={styles.questionsHeader}>
                <h1 className={styles.heading}>Вопросы</h1>

                {!collection.isFree && (
                  <Link to="/login" className={styles.joinLink}>
                    Стать участником сообщества
                    <img src={arrowRight} alt="" />
                  </Link>
                )}
              </div>
              {!collection.isFree ? (
                <div className={styles.lockedQuestions}>
                  <img src={castleIcon} alt="" />
                  <p>
                    Список вопросов появится у участников
                    <br />
                    сообщества
                  </p>
                </div>
              ) : questionsLoading ? (
                <QuestionsListSkeleton />
              ) : questionsError ? (
                <p>Не удалось загрузить вопросы</p>
              ) : questions.length === 0 ? (
                <p>В коллекции пока нет вопросов</p>
              ) : allQuestionsLoading ? (
                <QuestionsListSkeleton />
              ) : allQuestionsError ? (
                <p>Не удалось загрузить список вопросов</p>
              ) : (
                <QuestionsList
                  questions={questions}
                  navigationState={{
                    source: "collection",
                    collectionId: id,
                    questionIds: allQuestionIds,
                  }}
                />
              )}

              {collection.isFree && questionsTotalPages > 1 && (
                <Pagination
                  currentPage={questionsPage}
                  total={questionsTotalPages}
                  onClickPage={setQuestionsPage}
                />
              )}
            </div>
          </div>

          <aside className={styles.sidebarColumn}>
            <CollectionSidebar
              collection={{
                ...collection,
                questionsCount:
                  questionsData?.total ?? collection.questionsCount,
              }}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
