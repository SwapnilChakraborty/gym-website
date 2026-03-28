import React from 'react';

const stories = [
  {
    image: "/images/success-1.png",
    text: "I have been coached by the team at Muscle Major for 5 years. I have seen a huge difference in my strength and agility. Highly recommended!",
  },
  {
    image: "/images/success-2.png",
    text: "My journey at Muscle Major started with a weight goal. Now it's about a lifestyle. The coaches are incredible and the community is supportive.",
  },
  {
    image: "/images/success-3.png",
    text: "Joining this gym was the best decision I ever made for my health. The facilities are top-notch and the atmosphere is electric.",
  },
  {
    image: "/images/success-4.png",
    text: "The class studio is where I found my flow. High intensity combined with expert guidance. I've never felt better in my life.",
  }
];

const SuccessStories = () => {
  return (
    <section className="bg-black py-24 px-6 md:px-12">
      <h2 className="text-4xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-20 text-center opacity-40">
        Success Stories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {stories.map((story, idx) => (
          <div key={idx} className="flex flex-col gap-6 group">
            <div className="aspect-[4/5] overflow-hidden rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-[1.02] shadow-xl">
              <img 
                src={story.image} 
                alt={`Success Story ${idx + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-white/50 leading-relaxed italic border-l-2 border-lime-gym pl-4 group-hover:text-white/80 transition-colors">
              "{story.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SuccessStories;
