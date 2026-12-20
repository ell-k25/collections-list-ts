import { socialLinks } from '../config/socialLinks';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logo}>Yeahub</div>

        <p className={styles.text}>
          Выбери, каким будет IT завтра, вместе с нами
        </p>

        <p className={styles.description}>
          YeaHub — это полностью открытый проект, призванный объединить и
          улучшить IT-сферу. Наш исходный код доступен для просмотра на GitHub.
          Дизайн проекта также открыт для ознакомления в Figma.
        </p>

        <div className={styles.socialInfo}>
          <p className={styles.copyright}>© 2026 YeaHub</p>

          <div className={styles.rightGroup}>
            <p className={styles.socialText}>Ищите нас и в других соцсетях @yeahub_it</p>

            <ul className={styles.socialsList}>
              {socialLinks.map((social) => (
                <li key={social.title}>
                  <a
                    href={social.url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.title}
                  >
                    <img src={social.icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}