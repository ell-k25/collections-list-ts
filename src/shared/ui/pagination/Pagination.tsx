import type { Dispatch, SetStateAction } from "react";
import { getPagination } from "@/shared/lib/getPagination";
import paginationArrowLeft from '@/shared/assets/images/icons/paginationArrowLeft.png'
import paginationArrowRight from '@/shared/assets/images/icons/paginationArrowRight.png'
import styles from "./Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  total: number;
  onClickPage: Dispatch<SetStateAction<number>>;
}

export function Pagination({
  currentPage,
  total,
  onClickPage,
}: PaginationProps) {
  const { pages, canClickPrevious, canClickNext } = getPagination(
    currentPage,
    total,
  );

  if (total <= 1) {
    return null;
  }

  return (
    <ul className={styles.paginationList}>
      <li>
        <button
          type="button"
          onClick={() => onClickPage((prev) => prev - 1)}
          disabled={!canClickPrevious}
          aria-label="Предыдущая страница"
        >
          <img src={paginationArrowLeft} width={28} height={28} alt="" />
        </button>
      </li>

      {pages.map((page, index) => (
        <li
          key={`${page}-${index}`}
          className={`${styles.paginationItem} ${
            currentPage === page ? styles.active : ""
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (page !== "..." && page !== currentPage) {
                onClickPage(page);
              }
            }}
            disabled={page === "..."}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        </li>
      ))}

      <li>
        <button
          type="button"
          onClick={() => onClickPage((prev) => prev + 1)}
          disabled={!canClickNext}
          aria-label="Следующая страница"
        >
          <img src={paginationArrowRight} width={28} height={28} alt="" />
        </button>
      </li>
    </ul>
  );
}
