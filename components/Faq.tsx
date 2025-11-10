
import React, { useState } from 'react';

const faqData = [
    {
        question: "Is Best Shot available on both iOS and Android?",
        answer: "Yes! Best Shot is available for free on both the Apple App Store and the Google Play Store. You can download it by clicking the badges at the top or bottom of this page."
    },
    {
        question: "How does the daily challenge work?",
        answer: "Every 24 hours, a new hole is selected from our library of world-class virtual courses. You get a limited number of attempts to get a hole-in-one. Your best shot is ranked on the global leaderboard."
    },
    {
        question: "Can I use Best Shot offline?",
        answer: "An internet connection is required to participate in the daily challenges and sync your progress with the global leaderboard. However, certain practice modes will be available offline in a future update."
    },
    {
        question: "How accurate is the physics engine?",
        answer: "Our physics engine is built on real-world ball flight data and accounts for variables like wind speed, air density, humidity, and elevation to provide a hyper-realistic simulation."
    },
];

interface FaqItemProps {
    item: { question: string, answer: string };
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ item, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 py-6">
            <button onClick={onClick} className="w-full flex justify-between items-center text-left">
                <h3 className="text-lg font-semibold text-slate-800">{item.question}</h3>
                <svg className={`h-6 w-6 text-slate-500 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                <p className="text-slate-600">{item.answer}</p>
            </div>
        </div>
    );
}

const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
                </div>
                <div className="mt-12 max-w-3xl mx-auto">
                    {faqData.map((item, index) => (
                        <FaqItem
                            key={index}
                            item={item}
                            isOpen={openIndex === index}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;
