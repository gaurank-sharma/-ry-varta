// import React from 'react';

// // Reusable Components
// const DestinationCard = ({ title, subtitle, duration, image, className }) => (
//   <div className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}>
//     <img 
//       src={image} 
//       alt={title} 
//       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//     />
//     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
    
//     <div className="absolute top-6 left-6">
//       <span className="px-3 py-1 text-xs tracking-widest text-gold border border-gold/40 rounded-full bg-black/40 backdrop-blur-sm">
//         {duration}
//       </span>
//     </div>

//     <div className="absolute bottom-6 left-6">
//       <p className="text-gold text-xs tracking-[0.2em] uppercase mb-1">{subtitle}</p>
//       <h3 className="text-white text-3xl font-serif">{title}</h3>
//     </div>
//   </div>
// );

// const TimelineItem = ({ day, title, desc, image, isReversed }) => (
//   <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16 w-full mb-24`}>
//     <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden aspect-[4/3]">
//       <img src={image} alt={title} className="w-full h-full object-cover" />
//       <div className="absolute bottom-4 left-4 px-3 py-1 text-xs tracking-widest text-gold border border-gold/40 rounded-full bg-black/60 backdrop-blur-sm">
//         DAY {day}
//       </div>
//     </div>
    
//     <div className="w-full md:w-1/2 flex flex-col relative">
//       <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-gold bg-dark z-10 
//         ${isReversed ? '-right-[2.3rem]' : '-left-[2.3rem]'}`}>
//       </div>
//       <h4 className="text-white text-3xl font-serif mb-4">{title}</h4>
//       <p className="text-gray-400 text-sm leading-relaxed max-w-md">{desc}</p>
//     </div>
//   </div>
// );

// const ExperienceCard = ({ location, title, desc, image }) => (
//   <div className="flex flex-col md:flex-row bg-[#111] rounded-2xl overflow-hidden mb-8 border border-white/5">
//     <div className="w-full md:w-1/2 h-64 md:h-auto">
//       <img src={image} alt={title} className="w-full h-full object-cover" />
//     </div>
//     <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
//       <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">{location}</p>
//       <h3 className="text-white text-2xl md:text-3xl font-serif mb-4">{title}</h3>
//       <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">{desc}</p>
//       <a href="#" className="text-gold text-xs font-semibold tracking-widest uppercase flex items-center gap-2 hover:text-white transition-colors">
//         Learn More <span className="text-lg">→</span>
//       </a>
//     </div>
//   </div>
// );

// export default function App() {
//   return (
//     <div className="bg-darker font-sans text-white min-h-screen selection:bg-gold selection:text-black">
      
//       {/* --- HERO SECTION --- */}
//       <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden">
//         {/* Replace with your Taj Mahal background image path */}
//         <div className="absolute inset-0 z-0">
//           <img src="/hero-1.jpg" alt="Hero Background" className="w-full h-full object-cover" />
//           <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-darker"></div>
//         </div>

//         {/* Navbar */}
//         <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
//           <div className="text-white text-xl md:text-2xl tracking-[0.2em] uppercase">
//             Āryāvarta
//           </div>
//           <div className="hidden lg:flex items-center gap-8 text-xs tracking-widest text-gray-300">
//             <a href="#" className="hover:text-gold transition-colors">Destinations</a>
//             <a href="#" className="hover:text-gold transition-colors">Journeys</a>
//             <a href="#" className="hover:text-gold transition-colors">Experiences</a>
//             <a href="#" className="hover:text-gold transition-colors">About</a>
//           </div>
//           <button className="px-6 py-2 border border-gold/50 text-gold text-xs tracking-widest rounded-full hover:bg-gold hover:text-black transition-all">
//             ENQUIRE
//           </button>
//         </nav>

//         {/* Hero Content */}
//         <div className="relative z-10 px-6 md:px-12 pb-24 md:pb-32 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-end justify-between gap-8">
//           <div className="max-w-3xl">
//             <div className="flex items-center gap-4 mb-6">
//               <div className="w-12 h-[1px] bg-gold"></div>
//               <span className="text-gold text-xs tracking-[0.2em] font-semibold">THE GOLDEN TRIANGLE</span>
//             </div>
//             <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[1.1] mb-8 drop-shadow-lg">
//               Where Legends <br/>
//               <span className="text-gold italic">Come Alive</span>
//             </h1>
//             <div className="flex items-center gap-6">
//               <button className="px-6 py-3 border border-white/30 rounded-full text-xs tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-2">
//                 EXPLORE JOURNEYS <span>→</span>
//               </button>
//               <button className="text-xs tracking-widest text-gray-300 hover:text-gold transition-colors">
//                 VIEW DESTINATIONS
//               </button>
//             </div>
//           </div>
          
//           <div className="text-right hidden md:block">
//             <p className="text-xs text-gray-400 tracking-wider">Agra, Uttar Pradesh</p>
//             <p className="text-[10px] text-gold tracking-widest mt-1">27.1751° N, 78.0421° E</p>
//           </div>
//         </div>
//       </section>


//       {/* --- DESTINATIONS SECTION --- */}
//       <section className="bg-darker py-24 md:py-32 px-4 md:px-12 max-w-[1400px] mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <h2 className="text-5xl md:text-6xl font-serif">
//             Extraordinary <br/>
//             <span className="text-gold italic">Places</span>
//           </h2>
//           <p className="text-gray-400 text-sm max-w-sm leading-relaxed md:text-right">
//             Each destination is handpicked for its cultural richness, natural beauty, and capacity to create unforgettable memories.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
//           <DestinationCard 
//             title="Rajasthan" subtitle="LAND OF KINGS" duration="10-14 DAYS"
//             image="/rajasthan.jpg" className="md:col-span-2"
//           />
//           <DestinationCard 
//             title="Kerala" subtitle="GOD'S OWN COUNTRY" duration="7-10 DAYS"
//             image="/kerela.jpg" className="md:col-span-1"
//           />
//           <DestinationCard 
//             title="Ladakh" subtitle="ROOF OF THE WORLD" duration="8-12 DAYS"
//             image="/ladakh.jpg" className="md:col-span-2 md:row-span-2"
//           />
//           <DestinationCard 
//             title="Jaipur" subtitle="THE PINK CITY" duration="5-7 DAYS"
//             image="/jaipur.jpg" className="md:col-span-1"
//           />
//           <DestinationCard 
//             title="Varanasi" subtitle="CITY OF LIGHT" duration="4-6 DAYS"
//             image="/varanasi.jpg" className="md:col-span-1"
//           />
//         </div>
//       </section>


//       {/* --- JOURNEYS SECTION --- */}
//       <section className="bg-dark py-24 md:py-32 px-4 md:px-12 relative">
//         <div className="max-w-[1200px] mx-auto">
          
//           <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-white/10 pb-16">
//             <div>
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="w-8 h-[1px] bg-gold"></div>
//                 <span className="text-gold text-xs tracking-[0.2em]">SIGNATURE JOURNEY</span>
//               </div>
//               <h2 className="text-5xl md:text-6xl font-serif mb-6">
//                 The Grand <br/>
//                 <span className="text-gold italic">Indian Odyssey</span>
//               </h2>
//               <p className="text-gray-400 text-sm max-w-md leading-relaxed">
//                 12 days of unparalleled luxury across India's most iconic destinations. Every moment curated, every detail perfected.
//               </p>
//             </div>
            
//             <div className="flex flex-col items-start md:items-end gap-4">
//               <div className="text-left md:text-right">
//                 <p className="text-xs text-gray-400 tracking-wider">Starting from</p>
//                 <p className="text-4xl font-serif text-gold mt-1">$12,500</p>
//                 <p className="text-xs text-gray-500 tracking-wider mt-1">per person</p>
//               </div>
//               <button className="px-6 py-3 border border-gold rounded-full text-gold text-xs tracking-widest hover:bg-gold hover:text-black transition-all">
//                 ENQUIRE NOW
//               </button>
//             </div>
//           </div>

//           <div className="relative">
//             {/* Timeline Line */}
//             <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10 -translate-x-1/2"></div>
            
//             <TimelineItem 
//               day="1-3" title="Delhi & Agra" isReversed={false}
//               desc="Private guided tours of the Taj Mahal at sunrise, Old Delhi's hidden gems, and Mughal heritage sites. Stay at The Oberoi Amarvilas."
//               image="/delhi-agra.jpg" 
//             />
//             <TimelineItem 
//               day="4-6" title="Jaipur & Ranthambore" isReversed={true}
//               desc="Explore the Pink City's palaces, then embark on exclusive tiger safaris in Ranthambore National Park."
//               image="/tiger.jpg" 
//             />
//             <TimelineItem 
//               day="7-9" title="Udaipur" isReversed={false}
//               desc="The City of Lakes awaits — private boat rides, palace dinners by candlelight, and Rajasthani cooking masterclasses."
//               image="/udaipur.jpg" 
//             />
//             <TimelineItem 
//               day="10-12" title="Kerala" isReversed={true}
//               desc="Conclude with houseboat cruises through emerald backwaters, Ayurvedic spa rituals, and serene beach sunsets."
//               image="/houseboat.jpg" 
//             />
//           </div>
//         </div>
//       </section>


//       {/* --- EXPERIENCES SECTION --- */}
//       <section className="bg-darker py-24 md:py-32 px-4 md:px-12">
//         <div className="max-w-[1000px] mx-auto">
          
//           <div className="flex flex-col items-center text-center mb-16">
//             <div className="flex items-center gap-4 mb-4">
//               <div className="w-8 h-[1px] bg-gold"></div>
//               <span className="text-gold text-xs tracking-[0.2em]">CURATED EXPERIENCES</span>
//               <div className="w-8 h-[1px] bg-gold"></div>
//             </div>
//             <h2 className="text-5xl md:text-6xl font-serif">
//               Beyond <span className="text-gold italic">Imagination</span>
//             </h2>
//           </div>

//           <div className="flex flex-col gap-6">
//             <ExperienceCard 
//               location="RANTHAMBORE"
//               title="Private Tiger Safari"
//               desc="Track Bengal tigers with expert naturalists in exclusive reserves closed to the public."
//               image="/tiger.jpg"
//             />
//             <ExperienceCard 
//               location="UDAIPUR"
//               title="Palace Candlelight Dinner"
//               desc="Dine in 400-year-old royal chambers with a personal chef preparing ancestral recipes."
//               image="/udaipur.jpg"
//             />
//             <ExperienceCard 
//               location="JAIPUR"
//               title="Heritage Palace Stay"
//               desc="Sleep in restored Maharaja suites with personal butler service and royal spa rituals."
//               image="/delhi-agra.jpg"
//             />
//           </div>

//         </div>
//       </section>

//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';

// --- REUSABLE COMPONENTS ---

const DestinationCard = ({ title, subtitle, duration, image, className }) => (
  <div className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}>
    <img 
      src={image} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
    <div className="absolute top-6 left-6">
      <span className="px-3 py-1 text-xs tracking-widest text-gold border border-gold/40 rounded-full bg-black/40 backdrop-blur-sm">
        {duration}
      </span>
    </div>
    <div className="absolute bottom-6 left-6">
      <p className="text-gold text-xs tracking-[0.2em] uppercase mb-1">{subtitle}</p>
      <h3 className="text-white text-3xl font-serif">{title}</h3>
    </div>
  </div>
);

const TimelineItem = ({ day, title, desc, image, isReversed }) => (
  <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16 w-full mb-24`}>
    <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden aspect-[4/3]">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute bottom-4 left-4 px-3 py-1 text-xs tracking-widest text-gold border border-gold/40 rounded-full bg-black/60 backdrop-blur-sm">
        DAY {day}
      </div>
    </div>
    <div className="w-full md:w-1/2 flex flex-col relative">
      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-gold bg-dark z-10 ${isReversed ? '-right-[2.3rem]' : '-left-[2.3rem]'}`}></div>
      <h4 className="text-white text-3xl font-serif mb-4">{title}</h4>
      <p className="text-gray-400 text-sm leading-relaxed max-w-md">{desc}</p>
    </div>
  </div>
);

const ExperienceCard = ({ location, title, desc, image }) => (
  <div className="flex flex-col md:flex-row bg-[#111] rounded-2xl overflow-hidden mb-8 border border-white/5">
    <div className="w-full md:w-1/2 h-64 md:h-auto">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
      <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">{location}</p>
      <h3 className="text-white text-2xl md:text-3xl font-serif mb-4">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">{desc}</p>
      <a href="#" className="text-gold text-xs font-semibold tracking-widest uppercase flex items-center gap-2 hover:text-white transition-colors">
        Learn More <span className="text-lg">→</span>
      </a>
    </div>
  </div>
);

// --- MODAL COMPONENT ---
const EnquiryFormModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-8 md:p-12 max-w-lg w-full relative animate-fade-in-up">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-white text-xl">
          ✕
        </button>
        <h3 className="text-3xl font-serif text-white mb-2">Begin Your Journey</h3>
        <p className="text-gray-400 text-sm mb-8">Share your details and our travel architects will contact you shortly.</p>
        
        <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
          <input type="text" placeholder="Full Name" className="bg-darker border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-gold transition-colors" required />
          <input type="email" placeholder="Email Address" className="bg-darker border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-gold transition-colors" required />
          <input type="tel" placeholder="Phone Number" className="bg-darker border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-gold transition-colors" />
          <textarea placeholder="Tell us about your dream journey..." rows="4" className="bg-darker border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-gold transition-colors resize-none"></textarea>
          <button type="submit" className="mt-4 bg-gold text-black font-semibold tracking-widest uppercase text-sm py-4 rounded-lg hover:bg-white transition-colors">
            Submit Enquiry
          </button>
        </form>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "We've travelled the world, but nothing compares to what ĀRYĀVARTA delivered in India. Flawless from start to finish.",
      name: "Marie-Claire D.",
      location: "Paris, France"
    },
    {
      quote: "The level of access and intimacy they create is unmatched. We felt like royalty at every turn.",
      name: "Robert & Lisa H.",
      location: "New York, USA"
    },
    {
      quote: "ĀRYĀVARTA crafted the most extraordinary journey of our lives. Every palace, every sunset, every moment was pure magic.",
      name: "Charlotte & James W.",
      location: "London, United Kingdom"
    }
  ];

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="bg-darker font-sans text-white min-h-screen selection:bg-gold selection:text-black">
      
      {/* Modal Overlay */}
      <EnquiryFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Ensure you have an image at public/hero-bg.jpg */}
          <img src="/hero-1.jpg" alt="Hero Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-darker"></div>
        </div>

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 md:py-8 w-full bg-gradient-to-b from-black/80 to-transparent">
          <div className="text-white text-xl md:text-2xl tracking-[0.2em] uppercase cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            Āryāvarta
          </div>
          <div className="hidden lg:flex items-center gap-8 text-xs tracking-widest text-gray-300">
            <a href="#destinations" className="hover:text-gold transition-colors">Destinations</a>
            <a href="#journeys" className="hover:text-gold transition-colors">Journeys</a>
            <a href="#experiences" className="hover:text-gold transition-colors">Experiences</a>
            <a href="#about" className="hover:text-gold transition-colors">About</a>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="px-6 py-2 border border-gold/50 text-gold text-xs tracking-widest rounded-full hover:bg-gold hover:text-black transition-all">
            ENQUIRE
          </button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 px-6 md:px-12 pb-24 md:pb-32 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-gold"></div>
              <span className="text-gold text-xs tracking-[0.2em] font-semibold">THE GOLDEN TRIANGLE</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[1.1] mb-8 drop-shadow-lg">
              Where Legends <br/>
              <span className="text-gold italic">Come Alive</span>
            </h1>
            <div className="flex items-center gap-6">
              <a href="#journeys" className="px-6 py-3 border border-white/30 rounded-full text-xs tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-2">
                EXPLORE JOURNEYS <span>→</span>
              </a>
              <a href="#destinations" className="text-xs tracking-widest text-gray-300 hover:text-gold transition-colors">
                VIEW DESTINATIONS
              </a>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs text-gray-400 tracking-wider">Agra, Uttar Pradesh</p>
            <p className="text-[10px] text-gold tracking-widest mt-1">27.1751° N, 78.0421° E</p>
          </div>
        </div>
      </section>


      {/* --- DESTINATIONS SECTION --- */}
      <section id="destinations" className="bg-darker py-24 md:py-32 px-4 md:px-12 max-w-[1400px] mx-auto scroll-mt-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <h2 className="text-5xl md:text-6xl font-serif">
            Extraordinary <br/>
            <span className="text-gold italic">Places</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed md:text-right">
            Each destination is handpicked for its cultural richness, natural beauty, and capacity to create unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          <DestinationCard title="Rajasthan" subtitle="LAND OF KINGS" duration="10-14 DAYS" image="/rajasthan.jpg" className="md:col-span-2" />
          <DestinationCard title="Kerala" subtitle="GOD'S OWN COUNTRY" duration="7-10 DAYS" image="/kerela.jpg" className="md:col-span-1" />
          <DestinationCard title="Ladakh" subtitle="ROOF OF THE WORLD" duration="8-12 DAYS" image="/ladakh.jpg" className="md:col-span-2 md:row-span-2" />
          <DestinationCard title="Jaipur" subtitle="THE PINK CITY" duration="5-7 DAYS" image="/jaipur.jpg" className="md:col-span-1" />
          <DestinationCard title="Varanasi" subtitle="CITY OF LIGHT" duration="4-6 DAYS" image="/varanasi.jpg" className="md:col-span-1" />
        </div>
      </section>


      {/* --- JOURNEYS SECTION --- */}
      <section id="journeys" className="bg-dark py-24 md:py-32 px-4 md:px-12 relative scroll-mt-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-white/10 pb-16">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-[1px] bg-gold"></div>
                <span className="text-gold text-xs tracking-[0.2em]">SIGNATURE JOURNEY</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-serif mb-6">
                The Grand <br/>
                <span className="text-gold italic">Indian Odyssey</span>
              </h2>
              <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                12 days of unparalleled luxury across India's most iconic destinations. Every moment curated, every detail perfected.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-4">
              <div className="text-left md:text-right">
                <p className="text-xs text-gray-400 tracking-wider">Starting from</p>
                <p className="text-4xl font-serif text-gold mt-1">₹95,000</p>
                <p className="text-xs text-gray-500 tracking-wider mt-1">per person</p>
              </div>
              <button onClick={() => setIsModalOpen(true)} className="px-6 py-3 border border-gold rounded-full text-gold text-xs tracking-widest hover:bg-gold hover:text-black transition-all">
                ENQUIRE NOW
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10 -translate-x-1/2"></div>
            <TimelineItem day="1-3" title="Delhi & Agra" isReversed={false} desc="Private guided tours of the Taj Mahal at sunrise, Old Delhi's hidden gems, and Mughal heritage sites. Stay at The Oberoi Amarvilas." image="/delhi-agra.jpg" />
            <TimelineItem day="4-6" title="Jaipur & Ranthambore" isReversed={true} desc="Explore the Pink City's palaces, then embark on exclusive tiger safaris in Ranthambore National Park." image="/tiger.jpg" />
            <TimelineItem day="7-9" title="Udaipur" isReversed={false} desc="The City of Lakes awaits — private boat rides, palace dinners by candlelight, and Rajasthani cooking masterclasses." image="/udaipur.jpg" />
            <TimelineItem day="10-12" title="Kerala" isReversed={true} desc="Conclude with houseboat cruises through emerald backwaters, Ayurvedic spa rituals, and serene beach sunsets." image="/houseboat.jpg" />
          </div>
        </div>
      </section>


      {/* --- EXPERIENCES SECTION --- */}
      <section id="experiences" className="bg-darker py-24 md:py-32 px-4 md:px-12 scroll-mt-20">
        <div className="max-w-[1000px] mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-gold"></div>
              <span className="text-gold text-xs tracking-[0.2em]">CURATED EXPERIENCES</span>
              <div className="w-8 h-[1px] bg-gold"></div>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif">
              Beyond <span className="text-gold italic">Imagination</span>
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <ExperienceCard location="RANTHAMBORE" title="Private Tiger Safari" desc="Track Bengal tigers with expert naturalists in exclusive reserves closed to the public." image="/tiger.jpg" />
            <ExperienceCard location="UDAIPUR" title="Palace Candlelight Dinner" desc="Dine in 400-year-old royal chambers with a personal chef preparing ancestral recipes." image="/udaipur.jpg" />
            <ExperienceCard location="JAIPUR" title="Heritage Palace Stay" desc="Sleep in restored Maharaja suites with personal butler service and royal spa rituals." image="/delhi-agra.jpg" />
            <ExperienceCard location="VARANASI" title="Sacred Ganga Ceremony" desc="Witness the ancient Aarti ceremony from a private boat as dawn breaks over the holy river." image="/varanasi.jpg" />
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section id="about" className="bg-dark py-20 px-6 border-y border-white/5 scroll-mt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h3 className="text-5xl font-serif text-gold mb-4">15+</h3>
            <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">Years of Excellence</p>
          </div>
          <div>
            <h3 className="text-5xl font-serif text-gold mb-4">2,400+</h3>
            <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">Happy Travellers</p>
          </div>
          <div>
            <h3 className="text-5xl font-serif text-gold mb-4">98%</h3>
            <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">Return Guests</p>
          </div>
          <div>
            <h3 className="text-5xl font-serif text-gold mb-4">50+</h3>
            <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">Curated Itineraries</p>
          </div>
        </div>
      </section>

      {/* --- GUEST STORIES SECTION --- */}
      <section className="bg-darker py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="w-8 h-[1px] bg-gold"></div>
            <span className="text-gold text-xs tracking-[0.2em]">GUEST STORIES</span>
            <div className="w-8 h-[1px] bg-gold"></div>
          </div>
          
          <div className="min-h-[200px] flex flex-col justify-center">
            <h3 className="text-3xl md:text-5xl font-serif leading-snug mb-10 italic font-light">
              "{testimonials[currentTestimonial].quote}"
            </h3>
            <div>
              <p className="text-white font-semibold mb-1">{testimonials[currentTestimonial].name}</p>
              <p className="text-gray-500 text-sm">{testimonials[currentTestimonial].location}</p>
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, idx) => (
              <button 
                key={idx} 
                onClick={() => setCurrentTestimonial(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${currentTestimonial === idx ? 'w-8 bg-gold' : 'w-2 bg-white/20'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="relative py-32 px-6 overflow-hidden flex items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img src="/ladakh.jpg" alt="Start Your Journey" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-gold"></div>
            <span className="text-gold text-xs tracking-[0.2em]">BEGIN YOUR JOURNEY</span>
            <div className="w-8 h-[1px] bg-gold"></div>
          </div>
          <h2 className="text-5xl md:text-7xl font-serif mb-8">
            Your Extraordinary <br/>
            <span className="text-gold italic">India Awaits</span>
          </h2>
          <p className="text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed">
            Every journey begins with a conversation. Tell us your dreams, and our travel architects will craft a bespoke itinerary unlike anything you've experienced.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-10 py-4 bg-gold text-black rounded-full text-xs font-bold tracking-widest hover:bg-white transition-all"
            >
              START PLANNING
            </button>
            <a href="tel:+911140000000" className="w-full sm:w-auto px-10 py-4 border border-white/30 rounded-full text-xs tracking-widest hover:border-gold hover:text-gold transition-all text-gray-300">
              +91 11 4000 0000
            </a>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-dark py-16 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <h4 className="text-white text-2xl tracking-[0.2em] uppercase mb-6 font-serif">Āryāvarta</h4>
              <p className="text-gray-400 text-sm leading-relaxed pe-4">
                Crafting once-in-a-lifetime journeys through India for the world's most discerning travellers since 2008.
              </p>
            </div>
            
            <div>
              <h5 className="text-gold text-xs tracking-[0.2em] mb-6 font-semibold">EXPLORE</h5>
              <ul className="flex flex-col gap-4 text-gray-400 text-sm">
                <li><a href="#destinations" className="hover:text-white transition-colors">Destinations</a></li>
                <li><a href="#journeys" className="hover:text-white transition-colors">Signature Journeys</a></li>
                <li><a href="#experiences" className="hover:text-white transition-colors">Experiences</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel Calendar</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-gold text-xs tracking-[0.2em] mb-6 font-semibold">COMPANY</h5>
              <ul className="flex flex-col gap-4 text-gray-400 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-gold text-xs tracking-[0.2em] mb-6 font-semibold">CONTACT</h5>
              <ul className="flex flex-col gap-4 text-gray-400 text-sm">
                <li><a href="mailto:concierge@aryavarta.com" className="hover:text-white transition-colors">concierge@aryavarta.com</a></li>
                <li><a href="tel:+911140000000" className="hover:text-white transition-colors">+91 11 4000 0000</a></li>
                <li className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-500">
                  New Delhi • Mumbai • London
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs text-gray-500">
            <p>© 2026 ĀRYĀVARTA. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}