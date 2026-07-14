import styles from './styles/Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.content}>
                    <span className={styles.badge}>Frontend-разработчик</span>
                    <h1>Привет! Я Юлия</h1>
                    <p>
                        Создаю современные, быстрые и адаптивные интерфейсы.<br />
                    </p>
                    <div className={styles.icons}>
                        <span>HTML5</span>
                        <span>CSS3</span>
                        <span>JavaScript</span>
                        <span>React</span>
                        <span>TypeScript</span>
                        <span>Git</span>
                        <span>Figma</span>
                        <span>Photoshop</span>
                        <span>AI / LLM</span>
                    </div>
                    <a href="#projects" className={styles.btnPrimary}>
                        Смотреть проекты
                    </a>
                </div>
            </div>
        </section>
    );
}