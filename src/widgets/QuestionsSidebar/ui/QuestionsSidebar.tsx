import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";

import type { QuestionFilters } from "@/entities/Question/model/types";
import type { Specialization } from "@/entities/Specialization/model/types";

import type { Skill } from "@/entities/Skills/model/types";
import styles from "./QuestionsSidebar.module.css";

interface SidebarProps {
  specializations: Specialization[];
  skills: Skill[];
  filters: QuestionFilters;
  onChange: Dispatch<SetStateAction<QuestionFilters>>;
}

const complexityOptions = [
  { label: "1–3", value: [1, 2, 3] },
  { label: "4–6", value: [4, 5, 6] },
  { label: "7–8", value: [7, 8] },
  { label: "9–10", value: [9, 10] },
];

const ratingOptions = [1, 2, 3, 4, 5];
const statusOptions = ["Изученные", "Не изученные", "Все"];

export function QuestionsSidebar({
  specializations,
  skills,
  filters,
  onChange,
}: SidebarProps) {
  const [selectedStatus, setSelectedStatus] = useState("Все");
  const [showAllSpecializations, setShowAllSpecializations] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);

  const updateFilter = <K extends keyof QuestionFilters>(
    name: K,
    value: QuestionFilters[K],
  ) => {
    onChange((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleOption = (name: "specializationId" | "skills", id: number) => {
    const currentValues = filters[name];

    const newValues = currentValues.includes(id)
      ? currentValues.filter((item) => item !== id)
      : [...currentValues, id];

    updateFilter(name, newValues);
  };

  const visibleSpecializations = showAllSpecializations
    ? specializations
    : specializations.slice(0, 5);

  const visibleSkills = showAllSkills ? skills : skills.slice(0, 8);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.search}>
        <input
          type="text"
          placeholder="Введите запрос..."
          value={filters.titleOrDescription}
          onChange={(event) =>
            updateFilter("titleOrDescription", event.target.value)
          }
        />
      </div>

      <div className={styles.filterGroup}>
        <h4>Специализации</h4>

        <div className={styles.filterOptions}>
          {visibleSpecializations.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.filterButton} ${
                filters.specializationId.includes(item.id) ? styles.active : ""
              }`}
              onClick={() => toggleOption("specializationId", item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>

        {specializations.length > 5 && (
          <button
            type="button"
            className={styles.showAll}
            onClick={() => setShowAllSpecializations((prev) => !prev)}
          >
            {showAllSpecializations ? "Скрыть" : "Посмотреть все"}
          </button>
        )}
      </div>

      <div className={styles.filterGroup}>
        <h4>Навыки</h4>

        <div className={styles.filterOptions}>
          {visibleSkills.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.filterButton} ${
                filters.skills.includes(item.id) ? styles.active : ""
              }`}
              onClick={() => toggleOption("skills", item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>

        {skills.length > 8 && (
          <button
            type="button"
            className={styles.showAll}
            onClick={() => setShowAllSkills((prev) => !prev)}
          >
            {showAllSkills ? "Скрыть" : "Посмотреть все"}
          </button>
        )}
      </div>

      <div className={styles.filterGroup}>
        <h4>Уровень сложности</h4>

        <div className={styles.filterOptions}>
          {complexityOptions.map((item) => {
            const isActive = item.value.every((value) =>
              filters.complexity.includes(value),
            );

            return (
              <button
                key={item.label}
                type="button"
                className={`${styles.filterButton} ${
                  isActive ? styles.active : ""
                }`}
                onClick={() => {
                  const newValues = isActive
                    ? filters.complexity.filter(
                        (value) => !item.value.includes(value),
                      )
                    : [...new Set([...filters.complexity, ...item.value])];

                  updateFilter("complexity", newValues);
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4>Рейтинг</h4>

        <div className={styles.filterOptions}>
          {ratingOptions.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.filterButton} ${
                filters.rate.includes(item) ? styles.active : ""
              }`}
              onClick={() => {
                const newValues = filters.rate.includes(item)
                  ? filters.rate.filter((value) => value !== item)
                  : [...filters.rate, item];

                updateFilter("rate", newValues);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4>Статус</h4>

        <div className={styles.filterOptions}>
          {statusOptions.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.filterButton} ${
                selectedStatus === item ? styles.active : ""
              }`}
              onClick={() => setSelectedStatus(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
