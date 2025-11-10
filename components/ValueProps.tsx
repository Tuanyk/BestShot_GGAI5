
import React from 'react';

interface PropCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const PropCard: React.FC<PropCardProps> = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
      <div className="inline-block bg-green-100 text-green-600 p-4 rounded-full">
        {icon}
      </div>
      <h3 className="mt-6 text-2xl font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </div>
);

const ValueProps: React.FC = () => {
  const features = [
    {
      icon: <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.8 9.925l.345-3.451A2 2 0 0110.13 4.5h3.74a2 2 0 011.985 1.974l.346 3.451M12 12h.01M12 15h.01M12 18h.01" /></svg>,
      title: 'Daily Global Challenges',
      description: 'A new course, a new hole, a new chance to win. Compete daily for the top spot on the global leaderboard.'
    },
    {
      icon: <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: 'Hyper-Realistic Engine',
      description: 'Feel the impact of wind, humidity, and elevation. Our advanced physics engine makes every shot feel real.'
    },
    {
      icon: <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
      title: 'AI-Powered Analytics',
      description: 'Track your performance with detailed shot metrics and get personalized coaching tips to improve your game.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">The Ultimate Golf Training Ground</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Practice smarter, not harder. Best Shot gives you the tools to perfect your swing from anywhere.</p>
        </div>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => <PropCard key={index} {...feature} />)}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
