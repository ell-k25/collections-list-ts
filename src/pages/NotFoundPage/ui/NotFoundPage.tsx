import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Страница не найдена</h1>
        <p className={styles.description}>
          Возможно, страница была удалена или адрес указан неправильно.
        </p>
        <Link to="/collections" className={styles.link}>
          Вернуться к коллекциям
        </Link>
      </div>
    </main>
  );
}