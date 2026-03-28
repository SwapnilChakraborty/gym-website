import React from 'react';
import { motion } from 'framer-motion';

const Mission = () => {
  return (
    <section className="bg-lime-gym py-20 px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-2xl">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          src="/images/mission.png" 
          alt="Mission" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110"
        />
      </div>
      
      <div className="w-full md:w-1/2 text-black">
        <h2 className="text-3xl md:text-6xl font-black uppercase leading-tight mb-8">
          Muscle Major Gym is on a mission to help you achieve your fitness goals and live a healthy lifestyle
        </h2>
        <button className="bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all transform hover:-translate-y-1">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Mission;
