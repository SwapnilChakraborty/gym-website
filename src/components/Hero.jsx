import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between bg-black overflow-hidden py-24 md:py-0">
      <div className="absolute top-20 right-20 w-32 h-32 bg-lime-gym rounded-full flex items-center justify-center p-4 text-black text-[10px] font-bold text-center leading-tight uppercase transform rotate-12 z-10 hidden lg:flex">
        We offer classes and personal training for your kids, big and small
      </div>

      <div className="w-full md:w-1/2 px-6 md:px-12 pt-20 relative z-10">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl xs:text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-8"
        >
          It's time to <br />
          <span className="text-lime-gym">be healthy</span> <br />
          and in <br />
          great shape
        </motion.h1>
        
        <Link to="/join">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-lime-gym text-black px-10 py-4 font-black uppercase tracking-widest text-lg hover:bg-white transition-colors"
          >
            Sign Up Now
          </motion.button>
        </Link>
      </div>

      <div className="w-full md:w-1/2 aspect-square md:h-screen relative overflow-hidden mt-12 md:mt-0">
        <img 
          src="/images/hero.png" 
          alt="Gym Hero" 
          className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent md:block hidden"></div>
      </div>
    </section>
  );
};

export default Hero;
