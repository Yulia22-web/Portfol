// src/components/AiSkills.tsx
import styles from './styles/AiSkills.module.css';

const aiSkills = [
    { name: 'OpenAI API (ChatGPT)', description: 'Интеграция с GPT-4, настройка промптов' },
    { name: 'Локальные модели (Ollama)', description: 'Запуск и настройка LLM локально' },
    { name: 'ИИ-агенты в IDE', description: 'Continue.dev, GitHub Copilot' },
    { name: 'Генерация изображений', description: 'Midjourney, DALL-E, Stable Diffusion' },
    { name: 'Автоматизация с ИИ', description: 'Боты, парсеры с ИИ-логикой' },
];

export default function AiSkills() {
    return (
        <section id="ai-skills" className={styles.section}>
            <div className="container">
                <h2 className="section-title">Навыки работы с ИИ</h2>
                <p className={styles.description}>
                    Использую современные ИИ-инструменты для ускорения разработки, автоматизации и решения сложных задач.
                </p>
                <div className={styles.grid}>
                    {aiSkills.map((skill, index) => (
                        <div key={index} className={styles.card}>
                            <h3>{skill.name}</h3>
                            <p>{skill.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}