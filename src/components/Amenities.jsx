import React from 'react';
import { Dumbbell, Activity, Bike, Users } from 'lucide-react';

const amenities = [
  {
    icon: <Activity className="w-8 h-8 text-lime-gym" />,
    title: "Cardio Zone",
    desc: "Experience high-performance training with our state-of-the-art cardio equipment. Focus on heart health and endurance with personalized tracking.",
  },
  {
    icon: <Bike className="w-8 h-8 text-lime-gym" />,
    title: "Cycling Studio",
    desc: "Elevate your workout in our high-energy cycling studio. Pulse-pounding music and immersive visuals for the ultimate cardio experience.",
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-lime-gym" />,
    title: "Weights Zone",
    desc: "Build serious strength with our premium selection of free weights and machines. Optimized for hypertrophy and functional power.",
  },
  {
    icon: <Users className="w-8 h-8 text-lime-gym" />,
    title: "Class Studio",
    desc: "Join our expert-led group sessions in a space designed for focus and flow. From high-intensity training to mindful recovery.",
  }
];

const Amenities = () => {
  return (
    <section className="bg-black py-24 px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <h2 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter opacity-20">
          Our <br /> Amenities
        </h2>
        <div className="h-1 bg-lime-gym w-32 mb-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {amenities.map((item, idx) => (
          <div key={idx} className="group border-l border-white/10 p-6 hover:bg-white/5 transition-all duration-300">
            <div className="mb-6 transform group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold uppercase mb-4 text-lime-gym tracking-tight">{item.title}</h3>
            <p className="text-sm text-white/50 leading-relaxed mb-8">
              {item.desc}
            </p>
            <button className="bg-lime-gym text-black px-6 py-2 text-xs font-black uppercase tracking-widest hover:bg-white transition-colors">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Amenities;
