
import React, { useState, useMemo } from 'react';

type Environment = 'calm' | 'windy' | 'rainy';

const LiveDemo: React.FC = () => {
  const [environment, setEnvironment] = useState<Environment>('calm');

  const demoContent = useMemo(() => {
    switch (environment) {
      case 'windy':
        return {
          image: "https://picsum.photos/seed/golfwindy/1000/700",
          label: "Strong crosswind affecting ball flight.",
          wind: "20 MPH",
          conditions: "Cloudy",
        };
      case 'rainy':
        return {
          image: "https://picsum.photos/seed/golfrainy/1000/700",
          label: "Rain increasing green speed and reducing distance.",
          wind: "5 MPH",
          conditions: "Rainy",
        };
      case 'calm':
      default:
        return {
          image: "https://picsum.photos/seed/golfcalm/1000/700",
          label: "Perfect conditions for a record shot.",
          wind: "2 MPH",
          conditions: "Sunny",
        };
    }
  }, [environment]);

  const ToggleButton: React.FC<{
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
  }> = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
        active ? 'bg-green-600 text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100'
      }`}
    >
      {children}
    </button>
  );

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Experience Live Conditions</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">Our physics engine reacts in real-time. Toggle the environment below to see how conditions affect your shot.</p>
        </div>
        <div className="mt-12 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/3 space-y-4 flex flex-row lg:flex-col justify-center">
              <ToggleButton active={environment === 'calm'} onClick={() => setEnvironment('calm')}>
                ☀️ Calm & Sunny
              </ToggleButton>
              <ToggleButton active={environment === 'windy'} onClick={() => setEnvironment('windy')}>
                💨 Windy
              </ToggleButton>
              <ToggleButton active={environment === 'rainy'} onClick={() => setEnvironment('rainy')}>
                🌧️ Rainy
              </ToggleButton>
          </div>
          <div className="w-full lg:w-2/3 relative">
            <div className="aspect-w-16 aspect-h-9 bg-slate-200 rounded-2xl shadow-2xl overflow-hidden">
                <img src={demoContent.image} alt={`Golf course in ${environment} conditions`} className="w-full h-full object-cover transition-transform duration-500 ease-in-out transform hover:scale-105" />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white">
                    <div className="bg-black/50 backdrop-blur-sm p-4 rounded-xl">
                        <p className="font-bold text-lg">{demoContent.label}</p>
                        <p className="text-sm">Wind: {demoContent.wind} | Conditions: {demoContent.conditions}</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;
