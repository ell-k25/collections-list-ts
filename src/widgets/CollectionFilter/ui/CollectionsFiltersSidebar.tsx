import { useState } from "react";
import styles from "./CollectionsFiltersSidebar.module.css";
import type { Specialization } from "@/entities/Specialization/model/types";

interface CollectionsFiltersSidebarProps {
  search: string;
  onSearchChange: (value: string) => void;

  access: boolean | undefined;
  onAccessChange: (value: boolean | undefined) => void;

  specializations: Specialization[];
  selectedSpecializations: number[];
  onToggleSpecialization: (id: number) => void;

  specializationsLoading: boolean;
  specializationsError: boolean;
}

export function CollectionsFiltersSidebar({
  search,
  onSearchChange,
  access,
  onAccessChange,
  specializations,
  selectedSpecializations,
  onToggleSpecialization,
  specializationsLoading,
  specializationsError,
}: CollectionsFiltersSidebarProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleSpecializations = showAll
    ? specializations
    : specializations.slice(0, 3);

  return (
    <aside className={styles.sidebar}>
      <input
        className={styles.search}
        type="search"
        placeholder="Введите запрос"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <section className={styles.filterSection}>
        <h3 className={styles.heading}>Специализации</h3>

        {specializationsLoading ? (
          <p>Загружаем специализации...</p>
        ) : specializationsError ? (
          <p>Не удалось загрузить специализации</p>
        ) : specializations.length === 0 ? (
          <p>Специализации не найдены</p>
        ) : (
          <>
            <div className={styles.options}>
              {visibleSpecializations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.option} ${
                    selectedSpecializations.includes(item.id)
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() => onToggleSpecialization(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {specializations.length > 3 && (
              <button
                type="button"
                className={styles.showAll}
                onClick={() => setShowAll((previous) => !previous)}
              >
                {showAll ? "Свернуть" : "Посмотреть все"}
              </button>
            )}
          </>
        )}
      </section>

      <section className={styles.filterSection}>
        <h3 className={styles.heading}>Доступ</h3>

        <div className={styles.options}>
          <button
            type="button"
            className={`${styles.option} ${
              access === false ? styles.selected : ""
            }`}
            onClick={() => onAccessChange(access === false ? undefined : false)}
          >
            ☆ Для участников
          </button>

          <button
            type="button"
            className={`${styles.option} ${
              access === true ? styles.selected : ""
            }`}
            onClick={() => onAccessChange(access === true ? undefined : true)}
          >
            Для всех
          </button>
        </div>
      </section>
    </aside>
  );
}
