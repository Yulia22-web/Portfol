import { useState } from 'react';
import styles from './styles/Faq.module.css';

const faqs = [
    {
        question: 'С какими технологиями вы работаете?',
        answer: 'HTML, CSS, JavaScript, React, TypeScript, Git, работа с API, адаптивная вёрстка.',
    },
    {
        question: 'Вы верстаете по макетам Figma / Photoshop?',
        answer: 'Да, я работаю с Figma, Photoshop, Sketch, PDF и другими форматами.',
    },
    {
        question: 'Сколько времени занимает вёрстка сайта?',
        answer: 'От 1 до 7 дней в зависимости от сложности и количества страниц.',
    },
    {
        question: 'Предоставляете ли вы гарантию на работу?',
        answer: 'Да, я даю бесплатные правки в рамках ТЗ и всегда на связи.',
    },
    {
        question: 'Как можно с вами связаться?',
        answer: 'Через Telegram, email, Max, WhatsApp или по номеру телефона.',
    },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className={styles.faq}>
            <div className="container">
                <h2 className="section-title">Часто задаваемые вопросы</h2>
                <div className={styles.list}>
                    {faqs.map((faq, index) => (
                        <div key={index} className={styles.item}>
                            <button className={styles.question} onClick={() => toggle(index)}>
                                {faq.question}
                                <span className={styles.icon}>{openIndex === index ? '−' : '+'}</span>
                            </button>
                            {openIndex === index && (
                                <div className={styles.answer}>
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}