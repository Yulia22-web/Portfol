import { useState } from 'react';
import styles from './styles/AiDemo.module.css';

export default function AiDemo() {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        setResponse('');

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            setResponse(`Ответ на запрос: "${prompt}". Здесь будет ответ от ИИ.`);

        } catch (error) {
            setResponse('❌ Ошибка при запросе к ИИ');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="ai-demo" className={styles.section}>
            <div className="container">
                <h2 className="section-title">🤖 Демонстрация работы с ИИ</h2>
                <p className={styles.description}>
                    Пример интеграции с нейросетями. Введите запрос и получите ответ.
                </p>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Напишите запрос для ИИ..."
                            className={styles.input}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className={styles.button}
                            disabled={isLoading || !prompt.trim()}
                        >
                            {isLoading ? '⏳ Отправка...' : '🚀 Отправить'}
                        </button>
                    </div>
                </form>

                {response && (
                    <div className={styles.response}>
                        <h4>Ответ:</h4>
                        <p>{response}</p>
                    </div>
                )}
            </div>
        </section>
    );
}