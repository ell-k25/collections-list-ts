import { useState } from "react";
import { CollectionCard } from "@/entities/Collection";
import { useGetCollectionsPublicQuery } from "@/entities/Collection/api/collectionApi";
import styles from "./CollectionsPage.module.css";
import { Pagination } from "@/shared/ui/pagination";

export function CollectionsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [access, setAccess] = useState<boolean | undefined>(undefined);
  const [selectedSpecializations, setSelectedSpecializations] = useState<
    number[]
  >([]);

  const { data, isLoading, isError, error } = useGetCollectionsPublicQuery({
    page: currentPage,
    limit: 6,
    titleOrDescriptionSearch: search || undefined,
    isFree: access,
    specializations: selectedSpecializations.length
      ? selectedSpecializations
      : undefined,
  });

  const collections = data?.data ?? [];
  const totalPages = Math.ceil((data?.total ?? 0) / 6);

  // Временно формируем список специализаций из полученных коллекций.
  // Позже подключим отдельный запрос getSpecializations.
  const specializations = Array.from(
    new Map(
      collections
        .flatMap((collection) => collection.specializations)
        .map((item) => [item.id, item] as const),
    ).values(),
  );

  const toggleSpecialization = (id: number) => {
    setSelectedSpecializations((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
    setCurrentPage(1);
  };

  return (
    <main className={styles.page}>
      <section className={styles.collections}>
        <h1 className={styles.heading}>Коллекции</h1>

        {isLoading && <p>Загружаем коллекции...</p>}

        {isError && <p>Не удалось загрузить коллекции: {String(error)}</p>}

        {!isLoading && !isError && (
          <>
            <div className={styles.list}>
              {collections.length > 0 ? (
                collections.map((collection) => (
                  <CollectionCard key={collection.id} collection={collection} />
                ))
              ) : (
                <p className={styles.empty}>Коллекции не найдены</p>
              )}
            </div>

            <Pagination
              currentPage={currentPage}
              total={totalPages}
              onClickPage={setCurrentPage}
            />
          </>
        )}
      </section>

      <aside className={styles.sidebar}>
        <div className={styles.search}>
          <span>⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Введите запрос"
          />
        </div>

        <section className={styles.filterGroup}>
          <h2>Специализации</h2>

          <div className={styles.specializations}>
            {specializations.map((item) => (
              <button
                type="button"
                key={item.id}
                className={
                  selectedSpecializations.includes(item.id)
                    ? styles.selected
                    : ""
                }
                onClick={() => toggleSpecialization(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={styles.showAll}
            onClick={() => setSelectedSpecializations([])}
          >
            Посмотреть все
          </button>
        </section>

        <section className={styles.filterGroup}>
          <h2>Доступ</h2>

          <div className={styles.accessFilters}>
            <button
              type="button"
              className={access === false ? styles.selected : ""}
              onClick={() => {
                setAccess(access === false ? undefined : false);
                setCurrentPage(1);
              }}
            >
              ☆ Для участников
            </button>

            <button
              type="button"
              className={access === true ? styles.selected : ""}
              onClick={() => {
                setAccess(access === true ? undefined : true);
                setCurrentPage(1);
              }}
            >
              Для всех
            </button>
          </div>
        </section>
      </aside>
    </main>
  );
}
