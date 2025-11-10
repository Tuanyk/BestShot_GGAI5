
import React from 'react';

interface StepProps {
    number: string;
    title: string;
    description: string;
    children: React.ReactNode;
}

const Step: React.FC<StepProps> = ({number, title, description, children}) => (
    <div className="relative">
      <div className="absolute -left-4 top-2 h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-3xl font-bold text-green-600">
        {number}
      </div>
      <div className="ml-20 pl-4">
        <div className="mb-2">{children}</div>
        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-slate-600">{description}</p>
      </div>
    </div>
);


const HowItWorks: React.FC = () => {
  return (
    <section id="howitworks" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Get in the Game in 3 Easy Steps</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">From download to the leaderboard in minutes. Here’s how to start your journey.</p>
        </div>
        <div className="max-w-3xl mx-auto mt-16 grid gap-16">
            <Step number="01" title="Download & Setup Your Profile" description="Get the app from the App Store or Google Play and customize your golfer and gear in seconds.">
                <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </Step>
            <Step number="02" title="Play the Daily Challenge" description="Each day presents a new hole-in-one challenge. Analyze the conditions, choose your club, and take your best shot.">
                <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </Step>
            <Step number="03" title="Analyze, Improve & Climb" description="Review your shot data with our AI coach, learn from your mistakes, and watch yourself climb the global ranks.">
                <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </Step>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
