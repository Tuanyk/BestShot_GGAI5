
import React from 'react';

const Analytics: React.FC = () => {
    const metrics = [
        "Club Head Speed",
        "Ball Velocity",
        "Launch Angle",
        "Spin Rate",
        "Shot Apex",
        "Carry Distance",
    ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Turn Data into Distance</h2>
            <p className="mt-4 text-lg text-slate-600">
              Our AI-powered coaching loop analyzes every aspect of your shot. Understand your swing, identify areas for improvement, and get actionable feedback to add yards to your drive and precision to your approach.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2">
              {metrics.map(metric => (
                <li key={metric} className="flex items-center space-x-2">
                  <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-slate-700">{metric}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img 
                src="https://picsum.photos/seed/golf-analytics/800/600" 
                alt="Shot analytics dashboard" 
                className="rounded-2xl shadow-xl"
            />
            <div className="absolute -top-4 -right-4 bg-green-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                AI COACHING ACTIVE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
