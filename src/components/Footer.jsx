import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-lime-gym text-black py-20 px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-lime-gym rounded-sm transform rotate-45"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase whitespace-nowrap">Muscle Major</span>
          </div>
          
          <div className="max-w-xs">
            <h3 className="text-sm font-black uppercase mb-4 opacity-40 italic">North Fort Berry</h3>
            <p className="text-lg font-bold leading-tight">
              123 Anywhere St. <br />
              Any City, ST 12345
            </p>
            <p className="mt-4 font-bold">
              T: 123-456-7890 <br />
              hello@reallygreatsite.com <br />
              @reallygreatsite
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h3 className="text-sm font-black uppercase mb-4 opacity-40 italic">Club Hours</h3>
          <div className="flex flex-col gap-4 font-bold text-lg">
            <p>Tuesday to Saturday <br /> 6:00 am to 12:00 am</p>
            <p>Sunday <br /> 6:00 am to 7:00 pm</p>
            <p className="text-sm opacity-50">Closed for Mondays</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h3 className="text-sm font-black uppercase mb-4 opacity-40 italic">Stay Connected</h3>
          <div className="flex gap-6">
            <a href="#" className="hover:scale-125 transition-transform">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="hover:scale-125 transition-transform">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" className="hover:scale-125 transition-transform">
              <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
          <div className="mt-auto pt-8 border-t border-black/10 text-xs font-black uppercase opacity-40">
            &copy; 2026 Muscle Major Gym. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
