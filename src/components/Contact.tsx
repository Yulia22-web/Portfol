import styles from './styles/Contact.module.css';

export default function Contact() {
    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <h2 className="section-title">Свяжитесь со мной</h2>
                <div className={styles.content}>
                    <div className={styles.item}>
                        <span>📧</span>
                        <a href="https://mail.google.com/mail/">uliaamelina0@gmail.com</a>
                    </div>
                    <div className={styles.item}>
                        <span>💬</span>
                        <a href="https://t.me/kisylkin2026" target="_blank" rel="noopener noreferrer">Telegram - https://t.me/kisylkin2026</a>
                    </div>
                    <div className={styles.item}>
                        <span>🐙</span>
                        <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer">GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    );
}