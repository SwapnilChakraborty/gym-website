import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const JoinPage = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 bg-black min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-1/2">
          <h1 className="text-5xl md:text-8xl font-black uppercase mb-8 tracking-tighter">Join <br /><span className="text-lime-gym">The Tribe</span></h1>
          <p className="text-white/60 text-lg mb-12 max-w-md">
            Ready to transform your life? Fill out the form below and our team will get in touch to start your journey.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-gym rounded-full flex items-center justify-center text-black"><Phone /></div>
              <span>123-456-7890</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-gym rounded-full flex items-center justify-center text-black"><Mail /></div>
              <span>hello@musclemajor.com</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lime-gym rounded-full flex items-center justify-center text-black"><MapPin /></div>
              <span>123 Anywhere St, Any City, ST 12345</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 bg-white rounded-3xl p-10 md:p-16 text-black shadow-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase opacity-40">First Name</label>
                <input type="text" className="border-b-2 border-black/10 py-3 focus:border-lime-gym outline-none font-bold" placeholder="John" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-black uppercase opacity-40">Last Name</label>
                <input type="text" className="border-b-2 border-black/10 py-3 focus:border-lime-gym outline-none font-bold" placeholder="Doe" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase opacity-40">Email Address</label>
              <input type="email" className="border-b-2 border-black/10 py-3 focus:border-lime-gym outline-none font-bold" placeholder="john@example.com" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase opacity-40">Membership Type</label>
              <select className="border-b-2 border-black/10 py-3 bg-transparent font-bold outline-none cursor-pointer">
                <option>Premium (Full Access)</option>
                <option>Standard (Gym Only)</option>
                <option>Class Enthusiast</option>
              </select>
            </div>
            <button className="w-full bg-black text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-lime-gym hover:text-black transition-all transform hover:scale-105 active:scale-95 shadow-xl mt-8">
              Send Membership Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JoinPage;
