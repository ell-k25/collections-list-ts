import { NavLink, Link } from 'react-router-dom';
import { navigationItems } from '../config/navigation';

import logo from '@/shared/assets/images/logo/logoYeahub.png';
import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/collections" className={styles.logo}>
          <img src={logo} alt="Yeahub" />
        </Link>

        <nav className={styles.nav}>
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/login" className={styles.loginBtn}>
            Вход
          </Link>

          <Link to="/register" className={styles.registerBtn}>
            Регистрация
          </Link>
        </div>
      </div>
    </header>
  );
};
