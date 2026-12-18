import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
      <h1>Главная страница</h1>
      <p>В разработке</p>
      </div>
    </main>
  );
}
