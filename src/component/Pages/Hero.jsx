// import React from 'react';
// import '../pages-css/Hero.css'; // CSS file ko import karna mat bhoolna

// const Hero = () => {
//   return (
//     <>
//       <section className="hero-section">
//         <div className="hero-content">
//           <h1>
//             Start your business with
//             <div className="sliding-words">
//               <span className="highlight">AutoSocial™</span>
//               <span className="highlight">AutoVoice™</span>
//               <span className="highlight">AutoIntel™</span>
//               <span className="highlight">AutoBlog™</span>
//             </div>
//           </h1>
//           <p>Start your business with us.</p>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Hero;





// import React from 'react';
// import '../pages-css/Hero.css';
// import { Share2, Brain, Network, Phone, Search, BookOpen } from 'lucide-react';

// const Hero = () => {
//   const cardsData = [
//     { title: "AutoSocial\u2122", desc: "Markets instantly.", icon: <Share2 size={36} /> },
//     { title: "AutoIntel\u2122", desc: "Captures behavior.", icon: <Brain size={36} /> },
//     { title: "IntelligenceLayer", desc: "Learns preferences.", icon: <Network size={36} /> },
//     { title: "AutoVoice\u2122", desc: "Calls in 60s.", icon: <Phone size={36} /> },
//     { title: "LeadFinder\u2122", desc: "Finds opportunities.", icon: <Search size={36} /> },
//     { title: "AutoBlog\u2122", desc: "Builds authority.", icon: <BookOpen size={36} /> }
//   ];

//   const handleDemoClick = () => {
//     window.open('https://autosocial.infotechlaunch.com/reserve-your-zip', '_blank');
//   };

//   return (
//     <div className="hero-container">
//       {/* Hero Header Section - Clean Stacked Layout */}
//       <section className="hero-section">
//         <div className="alignment-wrapper">
          
//           {/* Line 1: Main bold text on top */}
//           <h1 className="bold-text">Start our business with</h1>
          
//           {/* Line 2: Vertically scrolling words just below it */}
//           <div className="sliding-container vertical-slide">
//             <span className="highlight">AutoSocial™</span>
//             <span className="highlight">AutoVoice™</span>
//             <span className="highlight">AutoIntel™</span>
//             <span className="highlight">AutoBlog™</span>
//           </div>
          
//           {/* Line 3: Subtitle text at the very bottom */}
//           <p className="subtitle">Start your business with infotechlaunch</p>
          
//         </div>
//       </section>

//       {/* Cards Section */}
//       <section className="cards-section">
//         <div className="cards-row">
//           {cardsData.map((card, index) => (
//             <div className="animated-card" key={index}>
//               <div className="card-inner">
//                 <div className="card-icon">{card.icon}</div>
//                 <h3>{card.title}</h3>
//                 <p>{card.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Bottom Center Button */}
//       <div className="cta-container">
//         <button className="demo-btn" onClick={handleDemoClick}>Free Demo</button>
//       </div>
//     </div>
//   );
// };

// export default Hero;



import React from 'react';
import '../pages-css/Hero.css';
import { Share2, Brain, Network, Phone, Search, BookOpen } from 'lucide-react';

const Hero = () => {
  return (
    <div className="hero-container">
      {/* Hero Header Section */}
      <section className="hero-section">
        <div className="alignment-wrapper">
          <h1 className="bold-text">Start our business with</h1>
          <div className="sliding-container vertical-slide">
            <span className="highlight">AutoSocial™</span>
            <span className="highlight">AutoVoice™</span>
            <span className="highlight">AutoIntel™</span>
            <span className="highlight">AutoBlog™</span>
          </div>
          <p className="subtitle">Start your business with infotechlaunch</p>
        </div>
      </section>

      {/* Cards Section */}
      <section className="cards-section">
        <div className="cards-wrapper-track">
          
          {/* Group 1: First 3 Cards */}
          <div className="cards-group">
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><Share2 size={36} /></div>
                <h3>AutoSocial™</h3>
                <p>Markets instantly.</p>
              </div>
            </div>
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><Brain size={36} /></div>
                <h3>AutoIntel™</h3>
                <p>Captures behavior.</p>
              </div>
            </div>
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><Network size={36} /></div>
                <h3>IntelligenceLayer</h3>
                <p>Learns preferences.</p>
              </div>
            </div>
          </div>

          {/* Group 2: Next 3 Cards */}
          <div className="cards-group">
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><Phone size={36} /></div>
                <h3>AutoVoice™</h3>
                <p>Calls in 60s.</p>
              </div>
            </div>
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><Search size={36} /></div>
                <h3>LeadFinder™</h3>
                <p>Finds opportunities.</p>
              </div>
            </div>
            <div className="animated-card">
              <div className="card-inner">
                <div className="card-icon"><BookOpen size={36} /></div>
                <h3>AutoBlog™</h3>
                <p>Builds authority.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Bottom Center Button */}
      <div className="cta-container">
        <button className="demo-btn">Free Demo</button>
      </div>
    </div>
  );
};

export default Hero;