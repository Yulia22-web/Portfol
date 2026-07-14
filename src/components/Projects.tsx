import styles from './styles/Projects.module.css';

const projects = [
    {
        title: 'Интернет-магазин «Briaton»',
        description: 'Полноценный интернет-магазин с каталогом, корзиной, фильтрацией, сортировкой, пагинацией, аккордеоном, слайдером, валидацией. Вёрстка по Figma, модульная структура, TypeScript, React.',
        tech: ['React', 'TypeScript', 'CSS', 'API'],
        link: 'https://github.com/Yulia22-web/Dom/tree/main/stud_proj'
    },
    {
        title: 'Приложение для обрезки фото',
        description: 'Загрузка изображения, выделение области, обрезка и скачивание. Использованы Cropper.js, Parcel, JavaScript.',
        tech: ['JavaScript', 'Cropper.js', 'Parcel'],
        link: '#',
    },
    {
        title: 'Сайт-портфолио (этот сайт)',
        description: 'Современный сайт-портфолио с личным кабинетом, блогом, FAQ и адаптивным дизайном. React, TypeScript, CSS Modules, Vite.',
        tech: ['React', 'TypeScript', 'CSS Modules', 'Vite'],
        link: '#',
    },
];

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <h2 className="section-title">Проекты</h2>
                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} className={styles.card}>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className={styles.tech}>
                                {project.tech.map((t, i) => (
                                    <span key={i}>{t}</span>
                                ))}
                            </div>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                Смотреть на GitHub →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}