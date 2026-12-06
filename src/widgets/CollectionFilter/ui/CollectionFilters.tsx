import React from 'react';
import type { CollectionAccess } from '@/entities/Collection';
import styles from './CollectionFilters.module.css';

interface CollectionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  specializations: string[];
  selectedSpecialization: string;
  onSpecializationChange: (value: string) => void;
  access: CollectionAccess | 'all';
  onAccessChange: (value: CollectionAccess | 'all') => void;
}

export function CollectionFilters({
  search,
  onSearchChange,
  specializations,
  selectedSpecialization,
  onSpecializationChange,
  access,
  onAccessChange,
}: CollectionFiltersProps) {
  const [showAll, setShowAll] = React.useState(false);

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
        <h3 className={styles.heading}>Специализация</h3>

        <div className={styles.options}>
          {visibleSpecializations.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.option} ${
                selectedSpecialization === item ? styles.selected : ''
              }`}
              onClick={() =>
                onSpecializationChange(
                  selectedSpecialization === item ? '' : item,
                )
              }
            >
              {item}
            </button>
          ))}
        </div>

        {specializations.length > 3 && (
          <button
            type="button"
            className={styles.showAll}
            onClick={() => setShowAll((previous) => !previous)}
          >
            {showAll ? 'Свернуть' : 'Посмотреть все'}
          </button>
        )}
      </section>

      <section className={styles.filterSection}>
        <h3 className={styles.heading}>Доступ</h3>

        <div className={styles.options}>
          <button
            type="button"
            className={`${styles.option} ${
              access === 'Для участников' ? styles.selected : ''
            }`}
            onClick={() =>
              onAccessChange(
                access === 'Для участников' ? 'all' : 'Для участников',
              )
            }
          >
            ☆ Для участников
          </button>

          <button
            type="button"
            className={`${styles.option} ${
              access === 'Для всех' ? styles.selected : ''
            }`}
            onClick={() =>
              onAccessChange(access === 'Для всех' ? 'all' : 'Для всех')
            }
          >
            Для всех
          </button>
        </div>
      </section>
    </aside>
  );
}