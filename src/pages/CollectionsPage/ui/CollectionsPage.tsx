import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { CollectionCard } from "@/entities/Collection";
import { useGetCollectionsPublicQuery } from "@/entities/Collection/api/collectionApi";
import { useGetSpecializationsQuery } from "@/entities/Specialization/api/specializationApi";

import { Pagination } from "@/shared/ui/pagination";
import { CollectionsFiltersSidebar } from "@/widgets/CollectionFilter/ui/CollectionsFiltersSidebar";

import styles from "./CollectionsPage.module.css";
import { CollectionCardSkeleton } from "@/entities/Collection/ui/CollectionCardSkeleton/CollectionCardSkeleton";
import { SidebarSkeleton } from "@/widgets/CollectionFilter/ui/SidebarSkeleton";
import { PaginationSkeleton } from "@/shared/ui/pagination";

const COLLECTIONS_LIMIT = 6;
const SEARCH_DEBOUNCE_DELAY = 700;

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get("page"));

  const currentPage =
    Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const search = searchParams.get("search") ?? "";

  const accessParam = searchParams.get("isFree");
  const access =
    accessParam === "true" ? true : accessParam === "false" ? false : undefined;

  const selectedSpecializations =
    searchParams
      .get("specializations")
      ?.split(",")
      .map(Number)
      .filter((id) => Number.isInteger(id) && id > 0) ?? [];

  const [searchInput, setSearchInput] = useState(search);
  const [lastUrlSearch, setLastUrlSearch] = useState(search);

  if (search !== lastUrlSearch) {
    setLastUrlSearch(search);
    setSearchInput(search);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          const value = searchInput.trim();

          if (value === (next.get("search") ?? "")) {
            return previous;
          }

          if (value) {
            next.set("search", value);
          } else {
            next.delete("search");
          }

          next.delete("page");

          return next;
        },
        { replace: true },
      );
    }, SEARCH_DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [searchInput, setSearchParams]);

  const setFilterParams = (updates: Record<string, string | null>) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });

      return next;
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
  };

  const handleAccessChange = (value: boolean | undefined) => {
    setFilterParams({
      isFree: value === undefined ? null : String(value),
      page: null,
    });
  };

  const toggleSpecialization = (id: number) => {
    const next = selectedSpecializations.includes(id)
      ? selectedSpecializations.filter((item) => item !== id)
      : [...selectedSpecializations, id];

    setFilterParams({
      specializations: next.length ? next.join(",") : null,
      page: null,
    });
  };

  const {
    currentData: data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useGetCollectionsPublicQuery({
    page: currentPage,
    limit: COLLECTIONS_LIMIT,
    titleOrDescriptionSearch: search || undefined,
    isFree: access,
    specializations: selectedSpecializations.length
      ? selectedSpecializations
      : undefined,
  });

  const collections = data?.data ?? [];
  const totalPages = Math.ceil((data?.total ?? 0) / COLLECTIONS_LIMIT);

  const {
    data: specializations = [],
    isLoading: specializationsLoading,
    isError: specializationsError,
  } = useGetSpecializationsQuery();

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.content}>
          <section className={styles.collections}>
            <h1 className={styles.heading}>Коллекции</h1>

            {isLoading || isFetching ? (
              <div className={styles.list}>
                {Array.from({ length: COLLECTIONS_LIMIT }, (_, index) => (
                  <CollectionCardSkeleton key={index} />
                ))}
              </div>
            ) : isError ? (
              <p>Не удалось загрузить коллекции: {String(error)}</p>
            ) : (
              <div className={styles.list}>
                {collections.length > 0 ? (
                  collections.map((collection) => (
                    <CollectionCard
                      key={collection.id}
                      collection={collection}
                    />
                  ))
                ) : (
                  <p className={styles.empty}>Коллекции не найдены</p>
                )}
              </div>
            )}

            {!isError && (
              <div className={styles.paginationWrapper}>
                {isLoading || isFetching ? (
                  <PaginationSkeleton />
                ) : totalPages > 1 ? (
                  <Pagination
                    currentPage={currentPage}
                    total={totalPages}
                    onClickPage={(page) =>
                      setFilterParams({ page: String(page) })
                    }
                  />
                ) : null}
              </div>
            )}
          </section>

          {specializationsLoading ? (
            <SidebarSkeleton />
          ) : (
            <CollectionsFiltersSidebar
              search={searchInput}
              onSearchChange={handleSearchChange}
              access={access}
              onAccessChange={handleAccessChange}
              specializations={specializations}
              selectedSpecializations={selectedSpecializations}
              onToggleSpecialization={toggleSpecialization}
              specializationsLoading={specializationsLoading}
              specializationsError={specializationsError}
            />
          )}
        </div>
      </div>
    </main>
  );
}
