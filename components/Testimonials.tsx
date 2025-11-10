
import React, { useState, useCallback, useEffect } from 'react';

const testimonials = [
  {
    quote: "I've shaved 5 strokes off my handicap just by using the daily challenges. The feedback is incredible!",
    name: "Sarah K.",
    title: "Amateur Golfer",
    image: "https://picsum.photos/seed/user1/100/100",
  },
  {
    quote: "As a coach, I recommend Best Shot to all my students. It's the perfect tool for practicing smart and seeing real results.",
    name: "Michael R.",
    title: "Golf Coach",
    image: "https://picsum.photos/seed/user2/100/100",
  },
  {
    quote: "The graphics are stunning and the competition is fierce. It's just plain fun. I can't start my day without it.",
    name: "Jessica L.",
    title: "Weekend Warrior",
    image: "https://picsum.photos/seed/user3/100/100",
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };
  
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);


  return (
    <section id="reviews" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Our Players Are Saying</h2>
        </div>
        <div className="relative mt-12 max-w-3xl mx-auto">
          <div className="overflow-hidden">
             <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="flex-shrink-0 w-full text-center p-4">
                        <img src={testimonial.image} alt={testimonial.name} className="w-24 h-24 rounded-full mx-auto shadow-lg" />
                        <p className="mt-6 text-xl text-slate-700 italic">"{testimonial.quote}"</p>
                        <p className="mt-4 font-bold text-slate-900">{testimonial.name}</p>
                        <p className="text-slate-500">{testimonial.title}</p>
                    </div>
                ))}
            </div>
          </div>
          <button onClick={prevTestimonial} className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-slate-100 transition">
            <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={nextTestimonial} className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-slate-100 transition">
            <svg className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
           <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
            {testimonials.map((_, index) => (
              <button key={index} onClick={() => setCurrentIndex(index)} className={`w-3 h-3 rounded-full transition ${currentIndex === index ? 'bg-green-600' : 'bg-slate-300'}`}></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
