import React from 'react';
import { Clock, Users, Zap, Target } from 'lucide-react';

const classes = [
  { name: "Power Lifting", time: "09:00 - 10:30", icon: <Target className="w-6 h-6 text-lime-gym" /> },
  { name: "HIIT Intensity", time: "11:00 - 12:00", icon: <Zap className="w-6 h-6 text-lime-gym" /> },
  { name: "Yoga Recovery", time: "17:00 - 18:00", icon: <Users className="w-6 h-6 text-lime-gym" /> },
  { name: "Night Cardio", time: "19:00 - 20:30", icon: <Clock className="w-6 h-6 text-lime-gym" /> }
];

const ClassesPage = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-black min-h-screen">
      <h1 className="text-5xl md:text-9xl font-black uppercase mb-16 tracking-tighter">Classes</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold uppercase text-lime-gym italic">Daily Schedule</h2>
          <div className="flex flex-col gap-4">
            {classes.map((cls, idx) => (
              <div key={idx} className="flex justify-between items-center p-6 border border-white/10 rounded-xl hover:bg-white/5 transition-all group">
                <div className="flex items-center gap-6">
                  {cls.icon}
                  <span className="text-xl font-bold uppercase">{cls.name}</span>
                </div>
                <span className="text-white/40 font-mono group-hover:text-lime-gym">{cls.time}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-lime-gym p-12 rounded-3xl text-black flex flex-col justify-center">
          <h2 className="text-4xl font-black uppercase mb-6 leading-tight">Join Our Expert-Led Training Sessions</h2>
          <p className="opacity-70 text-lg mb-8">
            Each class is led by a certified professional trainer focused on safety, performance, and maximum results.
          </p>
          <button className="bg-black text-white px-10 py-4 self-start font-bold uppercase tracking-widest hover:scale-110 transition-transform">
            Book a Class
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassesPage;
