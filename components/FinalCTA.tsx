
import React from 'react';

const AppStoreBadge = () => (
  <a href="#download" className="inline-block transition-transform hover:scale-105">
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/1200px-Download_on_the_App_Store_Badge.svg.png" alt="Download on the App Store" className="h-12" />
  </a>
);

const GooglePlayBadge = () => (
  <a href="#download" className="inline-block transition-transform hover:scale-105">
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/1200px-Google_Play_Store_badge_EN.svg.png" alt="Get it on Google Play" className="h-12" />
  </a>
);

const FinalCTA: React.FC = () => {
  return (
    <section id="download" className="py-20 bg-green-600">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Your Next Round Awaits</h2>
                <p className="mt-4 max-w-xl text-lg text-slate-600">Stop dreaming about the perfect shot and start hitting it. Download Best Shot now and join the daily challenge.</p>
                <div className="mt-8 flex justify-center md:justify-start items-center space-x-4">
                    <AppStoreBadge />
                    <GooglePlayBadge />
                </div>
            </div>
            <div className="flex-shrink-0 text-center">
                 <div className="bg-white p-4 rounded-lg shadow-md inline-block">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://example.com/bestshot" alt="QR Code to download app" className="w-32 h-32 md:w-40 md:h-40" />
                 </div>
                 <p className="mt-2 text-sm text-slate-500 font-semibold">Scan to Download</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
