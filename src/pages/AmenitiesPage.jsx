import React from 'react';
import Amenities from '../components/Amenities';
import { Shield, Zap, TrendingUp, Heart } from 'lucide-react';

const extraAmenities = [
  {
    icon: <Shield className="w-8 h-8 text-black" />,
    title: "Secure Lockers",
    desc: "RFID-enabled lockers for your peace of mind.",
  },
  {
    icon: <Zap className="w-8 h-8 text-black" />,
    title: "Recovery Lounge",
    desc: "Cryotherapy and massage chairs for post-workout recovery.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-black" />,
    title: "Progress Tracking",
    desc: "Integrated biometric scanning to monitor your gains.",
  },
  {
    icon: <Heart className="w-8 h-8 text-black" />,
    title: "Health Cafe",
    desc: "Organic smoothies and protein-packed meals.",
  }
];

const AmenitiesPage = () => {
  return (
    <div className="pt-20">
      <Amenities />
      
      <section className="bg-white text-black py-24 px-6 md:px-12">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 text-center">Premium Facilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {extraAmenities.map((item, idx) => (
            <div key={idx} className="bg-lime-gym p-8 rounded-2xl transform hover:-translate-y-2 transition-transform shadow-lg">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold uppercase mb-2">{item.title}</h3>
              <p className="opacity-70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AmenitiesPage;
