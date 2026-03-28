import React from 'react';
import SuccessStories from '../components/SuccessStories';

const StoriesPage = () => {
  return (
    <div className="pt-20">
      <div className="bg-lime-gym py-24 px-6 md:px-12 text-black text-center">
        <h1 className="text-5xl md:text-8xl font-black uppercase mb-6 tracking-tighter">The Hall of Fame</h1>
        <p className="text-xl font-bold max-w-2xl mx-auto italic opacity-60">
          Real people. Real results. Our community is built on the success of our members.
        </p>
      </div>
      <SuccessStories />
      <section className="bg-white py-24 px-6 md:px-12 text-black text-center">
        <h2 className="text-4xl font-black uppercase mb-8">Start Your Journey Today</h2>
        <button className="bg-lime-gym text-black px-12 py-5 text-xl font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all transform hover:-translate-y-2">
          Share Your Story
        </button>
      </section>
    </div>
  );
};

export default StoriesPage;
