import styles from './styles/Skills.module.css';

const skills = [
    { name: 'HTML5 / CSS3', level: 'Отлично' },
    { name: 'JavaScript (ES6+)', level: 'Отлично' },
    { name: 'TypeScript', level: 'Хорошо' },
    { name: 'React', level: 'Хорошо' },
    { name: 'Git / GitHub', level: 'Хорошо' },
    { name: 'Figma / Photoshop', level: 'Отлично' },
    { name: 'Адаптивная вёрстка', level: 'Отлично' },
    { name: 'API (REST, fetch)', level: 'Отлично' },
    { name: 'ИИ-агенты (Copilot, Cursor)', level: 'Отлично' },
];

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className="container">
                <h2 className="section-title">Навыки</h2>
                <div className={styles.grid}>
                    {skills.map((skill, index) => (
                        <div key={index} className={styles.card}>
                            <span className={styles.name}>{skill.name}</span>
                            <span className={styles.level}>{skill.level}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}