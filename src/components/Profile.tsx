// src/components/Profile.tsx
import { useState, useEffect } from 'react';
import styles from './styles/Profile.module.css';

interface ProfileProps {
    onLogout: () => void;
}

export default function Profile({ onLogout }: ProfileProps) {
    const [stats, setStats] = useState({
        coffee: 0,
        bugsFound: 0,
        bugsFixed: 0,
        reloads: 0,
        nervous: 0,
    });

    // Генерация случайной статистики при входе в кабинет
    useEffect(() => {
        const savedStats = localStorage.getItem('devStats');
        if (savedStats) {
            setStats(JSON.parse(savedStats));
        } else {
            generateStats();
        }
    }, []);

    const generateStats = () => {
        const newStats = {
            coffee: Math.floor(Math.random() * 200) + 50,
            bugsFound: Math.floor(Math.random() * 300) + 100,
            bugsFixed: Math.floor(Math.random() * 200) + 80,
            reloads: Math.floor(Math.random() * 2000) + 500,
            nervous: Math.floor(Math.random() * 50) + 20,
        };
        setStats(newStats);
        localStorage.setItem('devStats', JSON.stringify(newStats));
    };

    const refreshStats = () => {
        generateStats();
    };

    return (
        <div className={styles.profile}>
            <div className="container">
                <div className={styles.card}>
                    <div className={styles.avatar}>
                        <span>ЮК</span>
                    </div>
                    <h2>Юлия Ковельская</h2>
                    <p>uliaamelina0@gmail.com</p>

                    {/* Статистика */}
                    <div className={styles.stats}>
                        <h3>📊 Статистика разработчика</h3>
                        <div className={styles.statItem}>
                            <span>☕ Кофе выпито</span>
                            <span className={styles.statValue}>{stats.coffee}</span>
                        </div>
                        <div className={styles.statItem}>
                            <span>🐛 Найдено багов</span>
                            <span className={styles.statValue}>{stats.bugsFound}</span>
                        </div>
                        <div className={styles.statItem}>
                            <span>🔧 Исправлено багов</span>
                            <span className={styles.statValue}>{stats.bugsFixed}</span>
                        </div>
                        <div className={styles.statItem}>
                            <span>🔄 Перезагрузок страницы</span>
                            <span className={styles.statValue}>{stats.reloads}</span>
                        </div>
                        <div className={styles.statItem}>
                            <span>😤 Количество нервных срывов</span>
                            <span className={styles.statValue}>{stats.nervous}</span>
                        </div>
                        <div className={styles.statItem}>
                            <span>❓ Ещё не исправлено</span>
                            <span className={styles.statValue}>
                                {stats.bugsFound - stats.bugsFixed}
                            </span>
                        </div>
                        <button className={styles.refreshBtn} onClick={refreshStats}>
                            🔄 Обновить статистику
                        </button>
                    </div>

                    <button className={styles.logoutBtn} onClick={onLogout}>
                        Выйти
                    </button>
                    <button className={styles.backBtn} onClick={() => window.location.reload()}>
                        ← На главную
                    </button>
                </div>
            </div>
        </div>
    );
}