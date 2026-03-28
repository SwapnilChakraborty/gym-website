import React from 'react';

const coaches = [
  { name: "John Doe", role: "Strength Coach", bio: "10+ years of high-performance training." },
  { name: "Jane Smith", role: "HIIT Specialist", bio: "Former athletic champion focused on endurance." },
  { name: "Mike Tyson", role: "Powerlifting", bio: "Breaking boundaries in heavy weight training." }
];

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="px-6 md:px-12 mb-24 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
          <h1 className="text-5xl md:text-8xl font-black uppercase mb-8 tracking-tighter">About <br /><span className="text-lime-gym">Muscle Major</span></h1>
          <p className="text-white/60 text-lg leading-relaxed mb-8">
            Founded in 2010, Muscle Major Gym has grown from a local weight room into a world-class fitness hub. We believe in high-vis intensity and community-driven results.
          </p>
        </div>
        <div className="w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
          <img src="/images/mission.png" alt="Gym" className="w-full h-full object-cover" />
        </div>
      </div>

      <section className="px-6 md:px-12">
        <h2 className="text-4xl font-black uppercase mb-16 italic border-b-4 border-lime-gym inline-block">Meet Our Coaches</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {coaches.map((coach, idx) => (
            <div key={idx} className="bg-white/5 p-12 border border-white/10 hover:border-lime-gym transition-all transform hover:scale-105">
              <div className="w-32 h-32 bg-lime-gym rounded-full mx-auto mb-8 flex items-center justify-center text-4xl font-black text-black uppercase">
                {coach.name[0]}
              </div>
              <h3 className="text-2xl font-bold uppercase mb-2">{coach.name}</h3>
              <p className="text-lime-gym text-sm font-black uppercase mb-4 tracking-widest">{coach.role}</p>
              <p className="text-white/40 text-sm">{coach.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
