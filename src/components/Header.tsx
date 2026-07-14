import { useState } from 'react';
import styles from './styles/Header.module.css';

interface HeaderProps {
    isLoggedIn: boolean;
    onLoginClick: () => void;
    onProfileClick: () => void;
}

export default function Header({ isLoggedIn, onLoginClick, onProfileClick }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className="container">
                <nav className={styles.nav}>
                    <div className={styles.logo}>
                        <img src="/logo.png" alt="Логотип" className={styles.logoImg} />
                        <span>Юлия Ковельская</span>
                    </div>

                    <button className={styles.burger} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <ul className={`${styles.navLinks} ${isMenuOpen ? styles.open : ''}`}>
                        <li><a href="#skills">Навыки</a></li>
                        <li><a href="#projects">Проекты</a></li>
                        <li><a href="#blog">Блог</a></li>
                        <li><a href="#faq">FAQ</a></li>
                        <li><a href="#contact">Контакты</a></li>
                        {isLoggedIn ? (
                            <li>
                                <button className={styles.profileBtn} onClick={onProfileClick}>
                                    👤 Профиль
                                </button>
                            </li>
                        ) : (
                            <li>
                                <button className={styles.loginBtn} onClick={onLoginClick}>
                                    Войти
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
}