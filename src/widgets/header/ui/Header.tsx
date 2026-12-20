import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { navigationItems } from "../config/navigation";

import logo from "@/shared/assets/images/logo/logoYeahub.png";
import mobileLogo from "@/shared/assets/images/logo/logoYeahubMobile.png";
import altArrowDownBlack from "@/shared/assets/images/icons/altArrowDownBlack.png";
import styles from "./Header.module.css";

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header = ({ onToggleSidebar }: HeaderProps) => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const closeNav = () => setIsNavOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} onClick={closeNav}>
          <picture>
            <source media="(max-width: 480px)" srcSet={mobileLogo} />
            <img src={logo} alt="Yeahub" />
          </picture>
        </Link>

        <div className={styles.navWrapper}>
          <button
            type="button"
            className={styles.navToggle}
            aria-expanded={isNavOpen}
            aria-controls="header-navigation"
            onClick={() => setIsNavOpen((prev) => !prev)}
          >
            Подготовка
            <img
              src={altArrowDownBlack}
              alt=""
              className={`${styles.navArrow} ${
                isNavOpen ? styles.navArrowRotated : ""
              }`}
            />
          </button>

          <nav
            id="header-navigation"
            className={`${styles.nav} ${isNavOpen ? styles.navOpen : ""}`}
          >
            {navigationItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? styles.activeLink : styles.link
                }
                onClick={closeNav}
              >
                {item.title}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className={styles.actions}>
          <div className={styles.authActions}>
            <Link to="/login" className={styles.loginBtn}>
              Вход
            </Link>

            <Link to="/register" className={styles.registerBtn}>
              Регистрация
            </Link>
          </div>

          <button
            type="button"
            className={styles.burger}
            aria-label="Открыть фильтры"
            onClick={onToggleSidebar}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};
