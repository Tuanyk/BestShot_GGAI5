
import React from 'react';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={`w-5 h-5 ${className}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


const SocialProof: React.FC = () => {
    const brands = [
        { name: "GOLF TODAY", logo: "https://picsum.photos/seed/logo1/150/40?grayscale" },
        { name: "ProSwing Magazine", logo: "https://picsum.photos/seed/logo2/150/40?grayscale" },
        { name: "The Fairway Times", logo: "https://picsum.photos/seed/logo3/150/40?grayscale" },
        { name: "Links Weekly", logo: "https://picsum.photos/seed/logo4/150/40?grayscale" },
    ];
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-sm font-semibold text-green-600 tracking-wider uppercase">Trusted by the best in the game</h2>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                {brands.map(brand => (
                    <div key={brand.name} className="flex justify-center">
                        <img className="h-10 opacity-60 transition-opacity hover:opacity-100" src={brand.logo} alt={brand.name} />
                    </div>
                ))}
            </div>
            <div className="mt-12 p-8 bg-slate-100 rounded-2xl">
              <div className="flex items-center justify-center space-x-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <p className="mt-4 text-xl font-medium text-slate-800">"The most realistic mobile golf experience I've ever had. The daily challenge is my new addiction."</p>
              <p className="mt-2 text-slate-500">- Jordan Spieth, PGA Tour Pro</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
