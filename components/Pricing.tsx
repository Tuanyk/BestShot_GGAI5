
import React from 'react';

const CheckIcon: React.FC = () => (
    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
);

const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Choose Your Path to Victory</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Start for free or unlock your full potential with a Pro membership. Simple, transparent pricing.</p>
                </div>
                <div className="mt-16 grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Free Plan */}
                    <div className="border border-slate-200 rounded-2xl p-8 flex flex-col">
                        <h3 className="text-2xl font-bold">Free</h3>
                        <p className="mt-2 text-slate-500">For the casual golfer</p>
                        <p className="mt-6 text-5xl font-extrabold">$0<span className="text-lg font-medium text-slate-500">/month</span></p>
                        <a href="#download" className="mt-6 w-full text-center bg-slate-200 text-slate-800 font-bold py-3 rounded-lg hover:bg-slate-300 transition">Get Started</a>
                        <ul className="mt-8 space-y-4">
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Daily Challenge Access</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Basic Shot Analytics</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Global Leaderboard</span></li>
                        </ul>
                    </div>
                    {/* Pro Plan */}
                    <div className="relative border-2 border-green-600 rounded-2xl p-8 flex flex-col shadow-2xl">
                        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                            <span className="bg-green-600 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">Most Popular</span>
                        </div>
                        <h3 className="text-2xl font-bold text-green-600">Pro</h3>
                        <p className="mt-2 text-slate-500">For the dedicated player</p>
                        <p className="mt-6 text-5xl font-extrabold">$9.99<span className="text-lg font-medium text-slate-500">/month</span></p>
                        <a href="#download" className="mt-6 w-full text-center bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition">Go Pro</a>
                        <ul className="mt-8 space-y-4">
                             <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700"><strong>Everything in Free, plus:</strong></span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Unlimited AI Coaching</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Advanced Performance Metrics</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Historical Shot Analysis</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Exclusive Pro Tournaments</span></li>
                        </ul>
                    </div>
                    {/* Legend Plan */}
                    <div className="border border-slate-200 rounded-2xl p-8 flex flex-col">
                        <h3 className="text-2xl font-bold">Legend</h3>
                        <p className="mt-2 text-slate-500">For the aspiring professional</p>
                        <p className="mt-6 text-5xl font-extrabold">$19.99<span className="text-lg font-medium text-slate-500">/month</span></p>
                        <a href="#download" className="mt-6 w-full text-center bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-700 transition">Become a Legend</a>
                         <ul className="mt-8 space-y-4">
                             <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700"><strong>Everything in Pro, plus:</strong></span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Personalized Swing Feedback</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Virtual Pro Caddy</span></li>
                            <li className="flex items-start space-x-3"><CheckIcon /><span className="text-slate-700">Early Access to New Features</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
