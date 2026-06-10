// // import { useRef, useState } from "react";
// // import { motion, useInView } from "framer-motion";
// // import { Megaphone, PhoneCall, Brain, Search, PenTool, Zap, Cpu, BarChart3, ShieldCheck } from "lucide-react";
// // import "../pages-css/WhoWeAre.css"; // External CSS File link ki gayi hai

// // const products = [
// //   {
// //     name: "AutoSocial™", tagline: "Market Instantly. Everywhere.",
// //     desc: "Automatically creates and publishes listing content across all major social platforms.",
// //     metrics: [{ label: "Posts Created", value: "5,246" }, { label: "Reach", value: "1.2M" }, { label: "Engagement", value: "18.7K" }],
// //     accent: "#2D7FA7", icon: Megaphone, previewType: "social"
// //   },
// //   {
// //     name: "AutoVoice™", tagline: "Respond Fast. Win More.",
// //     desc: "Calls new leads within 60 seconds, 24/7, and books more conversations.",
// //     metrics: [{ label: "Calls Made", value: "75,000+" }, { label: "Response Time", value: "< 60 sec" }, { label: "Conversations", value: "29,000+" }],
// //     accent: "#f97316", icon: PhoneCall, previewType: "voice"
// //   },
// //   {
// //     name: "AutoIntel™", tagline: "Know What Buyers Want.",
// //     desc: "Captures and analyzes buyer behavior to reveal real-time preferences and intent.",
// //     metrics: [{ label: "Intel Sessions", value: "12,000+" }, { label: "Data Points", value: "2.4M+" }, { label: "Accuracy", value: "98%" }],
// //     accent: "#a855f7", icon: Brain, previewType: "intel"
// //   },
// //   {
// //     name: "LeadFinder™", tagline: "Find More. Close More.",
// //     desc: "Identifies and delivers new opportunities for listings in your market daily.",
// //     metrics: [{ label: "Opportunities", value: "5,000+" }, { label: "Match Rate", value: "85%" }, { label: "Deals Created", value: "1,200+" }],
// //     accent: "#eab308", icon: Search, previewType: "leads"
// //   },
// //   {
// //     name: "AutoBlog™", tagline: "Build Authority. Every Week.",
// //     desc: "Publishes SEO-optimized blog content weekly to grow visibility and authority.",
// //     metrics: [{ label: "Blogs Published", value: "520+" }, { label: "Organic Traffic", value: "45K+" }, { label: "Keywords Ranked", value: "2,300+" }],
// //     accent: "#0ea5e9", icon: PenTool, previewType: "blog"
// //   },
// // ];

// // export default function WhoWeAre() {
// //   const ref = useRef(null);
// //   const isInView = useInView(ref, { once: true, amount: 0.05 });
// //   const [hovered, setHovered] = useState(null);

// //   return (
// //     <section ref={ref} className="section-deep section-pad-lg">
// //       <div className="content-container">
// //         <div className="section-header">
// //           <h2 className="section-header__title">
// //             Meet The <span className="highlight">Operating System</span>
// //           </h2>
// //           <p className="section-header__sub">
// //             Each product solves a specific problem. <span className="highlight">Together they create an unfair advantage.</span>
// //           </p>
// //         </div>

// //         <div className="pr-grid">
// //           {products.map((p, i) => {
// //             const Icon = p.icon;
// //             return (
// //               <motion.div
// //                 key={i}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 animate={isInView ? { opacity: 1, y: 0 } : {}}
// //                 transition={{ duration: 0.5, delay: i * 0.1 }}
// //                 onMouseEnter={() => setHovered(i)}
// //                 onMouseLeave={() => setHovered(null)}
// //                 className="pr-card"
// //                 style={{
// //                   borderColor: hovered === i ? p.accent : "#F98C2C",
// //                   boxShadow: hovered === i ? `0 10px 25px -5px rgba(249,140,44,0.12), 0 4px 10px -5px rgba(249,140,44,0.06)` : "0 4px 20px rgba(0,0,0,0.04)",
// //                 }}
// //               >
// //                 <div className="pr-card-inner">
// //                   <div className="pr-info">
// //                     <div className="pr-icon-wrap" style={{ background: `${p.accent}15` }}>
// //                       <Icon size={16} style={{ color: p.accent }} />
// //                     </div>
// //                     <h4 className="pr-name">{p.name}</h4>
// //                     <p className="pr-tagline" style={{ color: p.accent }}>{p.tagline}</p>
// //                     <p className="pr-desc">{p.desc}</p>
// //                   </div>
                  
// //                   <div className="preview-box">
// //                     {p.previewType === "social" && (
// //                       <div className="preview-social">
// //                         <div className="preview-badge">JUST LISTED</div>
// //                         <div className="preview-photo" />
// //                         <span>1234 Oakridge Drive • $485,000</span>
// //                       </div>
// //                     )}
                    
// //                     {p.previewType === "voice" && (
// //                       <div className="preview-voice">
// //                         <div className="preview-label">New Lead</div>
// //                         <div className="preview-call" style={{ color: p.accent }}>Calling in 12s</div>
// //                         <PhoneCall size={14} color="#FFFFFF" style={{ background: p.accent, borderRadius: "50%", padding: 6 }} />
// //                       </div>
// //                     )}
                    
// //                     {p.previewType === "intel" && (
// //                       <div className="preview-intel">
// //                         <div style={{ fontWeight: 700, color: p.accent, marginBottom: 4, fontSize: 9 }}>Buyer Insights</div>
// //                         <div className="preview-row"><span>Viewed</span><span>8 Listings</span></div>
// //                         <div className="preview-row"><span>Price Range</span><span>$400K-$600K</span></div>
// //                         <div className="preview-bar"><div className="preview-bar-fill" style={{ width: "92%", background: p.accent }} /></div>
// //                       </div>
// //                     )}
                    
// //                     {p.previewType === "leads" && (
// //                       <div className="preview-leads">
// //                         <div style={{ fontWeight: 600, color: "#1C3D72", marginBottom: 4, fontSize: 9 }}>New Opportunities</div>
// //                         <div className="preview-row"><span>Expired</span><span style={{ color: p.accent }}>High</span></div>
// //                         <div className="preview-row"><span>FSBO</span><span style={{ color: "#eab308" }}>Med</span></div>
// //                       </div>
// //                     )}
                    
// //                     {p.previewType === "blog" && (
// //                       <div className="preview-blog">
// //                         <div style={{ fontSize: 8, color: p.accent, fontWeight: 700, marginBottom: 2 }}>NEW BLOG POST</div>
// //                         <div className="preview-photo" style={{ height: 40, marginBottom: 4 }} />
// //                         <div style={{ fontSize: 8, color: "#1C3D72", lineHeight: 1.2 }}>5 Things Buyers Need to Know</div>
// //                       </div>
// //                     )}
// //                   </div>
// //                 </div>
                
// //                 <div className="pr-metrics">
// //                   {p.metrics.map((m, j) => (
// //                     <div key={j}>
// //                       <div className="pr-metric-label">{m.label}</div>
// //                       <div className="pr-metric-value">{m.value}</div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </motion.div>
// //             );
// //           })}
// //         </div>

// //         <div className="pr-footer">
// //           <div className="pr-footer-left">
// //             <Cpu size={18} color="#F83A3A" />
// //             <span>Six engines. One system. Unlimited growth.</span>
// //           </div>
// //           <div className="pr-footer-badges">
// //             <span><Zap size={14} color="#2D7FA7" /> Works 24/7</span>
// //             <span><Cpu size={14} color="#2D7FA7" /> Fully Automated</span>
// //             <span><BarChart3 size={14} color="#2D7FA7" /> Tracks Everything</span>
// //             <span><ShieldCheck size={14} color="#2D7FA7" /> Always Compliant</span>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }






// import { useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { Megaphone, PhoneCall, Brain, Search, PenTool, Zap, Cpu, BarChart3, ShieldCheck } from "lucide-react";
// import "../pages-css/WhoWeAre.css";

// // Importing your local asset image safely
// import laptopImg from "../../assets/Images/laptop2.png"; 

// const products = [
//   {
//     name: "AutoSocial™", tagline: "Market Instantly. Everywhere.",
//     desc: "Automatically creates and publishes listing content across all major social platforms.",
//     metrics: [{ label: "Posts Created", value: "5,246" }, { label: "Reach", value: "1.2M" }, { label: "Engagement", value: "18.7K" }],
//     accent: "#2D7FA7", icon: Megaphone, previewType: "social",
//     gridClass: "card-top-left",
//     offX: 200, offY: 200
//   },
//   {
//     name: "AutoVoice™", tagline: "Respond Fast. Win More.",
//     desc: "Calls new leads within 60 seconds, 24/7, and books more conversations.",
//     metrics: [{ label: "Calls Made", value: "75,000+" }, { label: "Response Time", value: "< 60 sec" }, { label: "Conversations", value: "29,000+" }],
//     accent: "#f97316", icon: PhoneCall, previewType: "voice",
//     gridClass: "card-top-right",
//     offX: -200, offY: 200
//   },
//   {
//     name: "AutoIntel™", tagline: "Know What Buyers Want.",
//     desc: "Captures and analyzes buyer behavior to reveal real-time preferences and intent.",
//     metrics: [{ label: "Intel Sessions", value: "12,000+" }, { label: "Data Points", value: "2.4M+" }, { label: "Accuracy", value: "98%" }],
//     accent: "#a855f7", icon: Brain, previewType: "intel",
//     gridClass: "card-mid-left",
//     offX: 240, offY: 0
//   },
//   {
//     name: "LeadFinder™", tagline: "Find More. Close More.",
//     desc: "Identifies and delivers new opportunities for listings in your market daily.",
//     metrics: [{ label: "Opportunities", value: "5,000+" }, { label: "Match Rate", value: "85%" }, { label: "Deals Created", value: "1,200+" }],
//     accent: "#eab308", icon: Search, previewType: "leads",
//     gridClass: "card-bottom-left",
//     offX: 200, offY: -200
//   },
//   {
//     name: "AutoBlog™", tagline: "Build Authority. Every Week.",
//     desc: "Publishes SEO-optimized blog content weekly to grow visibility and authority.",
//     metrics: [{ label: "Blogs Published", value: "520+" }, { label: "Organic Traffic", value: "45K+" }, { label: "Keywords Ranked", value: "2,300+" }],
//     accent: "#0ea5e9", icon: PenTool, previewType: "blog",
//     gridClass: "card-bottom-right",
//     offX: -200, offY: -200
//   },
// ];

// export default function WhoWeAre() {
//   const [hovered, setHovered] = useState(null);

//   return (
//     <section className="section-deep section-pad-lg">
//       <div className="content-container">
//         <div className="section-header">
//           <h2 className="section-header__title">
//             Meet The <span className="highlight">Operating System</span>
//           </h2>
//           <p className="section-header__sub">
//             Each product solves a specific problem. <span className="highlight">Together they create an unfair advantage.</span>
//           </p>
//         </div>

//         {/* --- RESTRUCTURED SYSTEM GRID --- */}
//         <div className="hub-grid-system">
          
//           {/* CENTER IMAGE CORE: LAPTOP WEBP ASSET (Pushed to high z-index stack) */}
//           <div className="center-laptop-grid-box">
//             <div className="real-laptop-asset-wrap">
//               <img 
//                 src={laptopImg} 
//                 alt="System Dashboard Core" 
//                 className="real-laptop-img"
//               />
//               <div className="pulse-glow-behind" />
//             </div>
//           </div>

//           {/* DYNAMIC CARDS: Behind-the-laptop Pop Out Effect */}
//           {products.map((p, i) => {
//             const Icon = p.icon;
//             return (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, scale: 0, x: p.offX, y: p.offY }}
//                 whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
//                 viewport={{ once: false, amount: 0.15 }} 
//                 transition={{ 
//                   type: "spring", 
//                   stiffness: 70, 
//                   damping: 16,
//                   delay: i * 0.08 
//                 }}
//                 onMouseEnter={() => setHovered(i)}
//                 onMouseLeave={() => setHovered(null)}
//                 className={`pr-card grid-mapped-card ${p.gridClass}`}
//                 style={{
//                   borderColor: hovered === i ? p.accent : "#F98C2C",
//                   // Hover hone par card automatically laptop ke upar lift ho jayega stack me
//                   zIndex: hovered === i ? 20 : 5,
//                   boxShadow: hovered === i ? `0 15px 35px -5px rgba(249,140,44,0.22)` : "0 4px 20px rgba(0,0,0,0.03)",
//                 }}
//               >
//                 <div className="pr-card-inner">
//                   <div className="pr-info">
//                     <div className="pr-icon-wrap" style={{ background: `${p.accent}15` }}>
//                       <Icon size={16} style={{ color: p.accent }} />
//                     </div>
//                     <h4 className="pr-name">{p.name}</h4>
//                     <p className="pr-tagline" style={{ color: p.accent }}>{p.tagline}</p>
//                     <p className="pr-desc">{p.desc}</p>
//                   </div>
                  
//                   <div className="preview-box">
//                     {p.previewType === "social" && (
//                       <div className="preview-social">
//                         <div className="preview-badge">JUST LISTED</div>
//                         <div className="preview-photo" />
//                         <span>1234 Oakridge Drive • $485,000</span>
//                       </div>
//                     )}
                    
//                     {p.previewType === "voice" && (
//                       <div className="preview-voice">
//                         <div className="preview-label">New Lead</div>
//                         <div className="preview-call" style={{ color: p.accent }}>Calling in 12s</div>
//                         <PhoneCall size={14} color="#FFFFFF" style={{ background: p.accent, borderRadius: "50%", padding: 6 }} />
//                       </div>
//                     )}
                    
//                     {p.previewType === "intel" && (
//                       <div className="preview-intel">
//                         <div style={{ fontWeight: 700, color: p.accent, marginBottom: 4, fontSize: 9 }}>Buyer Insights</div>
//                         <div className="preview-row"><span>Viewed</span><span>8 Listings</span></div>
//                         <div className="preview-row"><span>Price Range</span><span>$400K-$600K</span></div>
//                         <div className="preview-bar"><div className="preview-bar-fill" style={{ width: "92%", background: p.accent }} /></div>
//                       </div>
//                     )}
                    
//                     {p.previewType === "leads" && (
//                       <div className="preview-leads">
//                         <div style={{ fontWeight: 600, color: "#1C3D72", marginBottom: 4, fontSize: 9 }}>New Opportunities</div>
//                         <div className="preview-row"><span>Expired</span><span style={{ color: p.accent }}>High</span></div>
//                         <div className="preview-row"><span>FSBO</span><span style={{ color: "#eab308" }}>Med</span></div>
//                       </div>
//                     )}
                    
//                     {p.previewType === "blog" && (
//                       <div className="preview-blog">
//                         <div style={{ fontSize: 8, color: p.accent, fontWeight: 700, marginBottom: 2 }}>NEW BLOG POST</div>
//                         <div className="preview-photo" style={{ height: 40, marginBottom: 4 }} />
//                         <div style={{ fontSize: 8, color: "#1C3D72", lineHeight: 1.2 }}>5 Things Buyers Need to Know</div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
                
//                 <div className="pr-metrics">
//                   {p.metrics.map((m, j) => (
//                     <div key={j}>
//                       <div className="pr-metric-label">{m.label}</div>
//                       <div className="pr-metric-value">{m.value}</div>
//                     </div>
//                   ))}
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Footer info banner */}
//         <div className="pr-footer">
//           <div className="pr-footer-left">
//             <Cpu size={18} color="#F83A3A" />
//             <span>Six engines. One system. Unlimited growth.</span>
//           </div>
//           <div className="pr-footer-badges">
//             <span><Zap size={14} color="#2D7FA7" /> Works 24/7</span>
//             <span><Cpu size={14} color="#2D7FA7" /> Fully Automated</span>
//             <span><BarChart3 size={14} color="#2D7FA7" /> Tracks Everything</span>
//             <span><ShieldCheck size={14} color="#2D7FA7" /> Always Compliant</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone, PhoneCall, Brain, Search, PenTool, Zap, Cpu, BarChart3, ShieldCheck } from "lucide-react";
import "../pages-css/WhoWeAre.css";

// Local asset image load
import laptopImg from "../../assets/Images/laptop2.png"; 

const products = [
  {
    id: 1,
    name: "AutoSocial™", tagline: "Market Instantly. Everywhere.",
    desc: "Automatically creates and publishes listing content across all major social platforms.",
    metrics: [{ label: "Posts Created", value: "5,246" }, { label: "Reach", value: "1.2M" }, { label: "Engagement", value: "18.7K" }],
    accent: "#2D7FA7", icon: Megaphone, previewType: "social",
    screenMock: { title: "Social Stream Engine", stat: "1.2M Total Impressions", status: "Campaign Live" }
  },
  {
    id: 2,
    name: "AutoVoice™", tagline: "Respond Fast. Win More.",
    desc: "Calls new leads within 60 seconds, 24/7, and books more conversations.",
    metrics: [{ label: "Calls Made", value: "75,000+" }, { label: "Response Time", value: "< 60 sec" }, { label: "Conversations", value: "29,000+" }],
    accent: "#f97316", icon: PhoneCall, previewType: "voice",
    screenMock: { title: "Voice Switchboard AI", stat: "Active Call Queue", status: "Dialing Lead #409" }
  },
  {
    id: 3,
    name: "AutoIntel™", tagline: "Know What Buyers Want.",
    desc: "Captures and analyzes buyer behavior to reveal real-time preferences and intent.",
    metrics: [{ label: "Intel Sessions", value: "12,000+" }, { label: "Data Points", value: "2.4M+" }, { label: "Accuracy", value: "98%" }],
    accent: "#a855f7", icon: Brain, previewType: "intel",
    screenMock: { title: "Intent Matrix Scanner", stat: "98% Targeting Accuracy", status: "Parsing Behavioral Logs" }
  },
  {
    id: 4,
    name: "LeadFinder™", tagline: "Find More. Close More.",
    desc: "Identifies and delivers new opportunities for listings in your market daily.",
    metrics: [{ label: "Opportunities", value: "5,000+" }, { label: "Match Rate", value: "85%" }, { label: "Deals Created", value: "1,200+" }],
    accent: "#eab308", icon: Search, previewType: "leads",
    screenMock: { title: "Geofence Lead Stream", stat: "1,200+ Active Pipeline", status: "New Map Matches Found" }
  },
  {
    id: 5,
    name: "AutoBlog™", tagline: "Build Authority. Every Week.",
    desc: "Publishes SEO-optimized blog content weekly to grow visibility and authority.",
    metrics: [{ label: "Blogs Published", value: "520+" }, { label: "Organic Traffic", value: "45K+" }, { label: "Keywords Ranked", value: "2,300+" }],
    accent: "#0ea5e9", icon: PenTool, previewType: "blog",
    screenMock: { title: "SEO Content Generation", stat: "45K Organic Traffic", status: "Indexing Complete" }
  },
];

export default function WhoWeAre() {
  const [activeId, setActiveId] = useState(1);
  
  const externalPanelRef = useRef(null);
  const laptopInternalScrollRef = useRef(null);
  
  // Preventing Infinite Render Loops by keeping source locks
  const isScrollingRef = useRef(null); 

  // Mechanism 1: When External Panel Scrolls -> Update Laptop Screen Position
  const handleExternalScroll = (e) => {
    if (isScrollingRef.current === "laptop") return;
    isScrollingRef.current = "external";

    const container = e.currentTarget;
    const scrollTop = container.scrollTop;
    const cardHeight = container.firstChild?.offsetHeight || 220;
    const calculatedIndex = Math.round(scrollTop / cardHeight);

    if (products[calculatedIndex] && products[calculatedIndex].id !== activeId) {
      setActiveId(products[calculatedIndex].id);
      
      // Mirror the precise scroll into the laptop viewport frame
      if (laptopInternalScrollRef.current) {
        const laptopFeedItemHeight = laptopInternalScrollRef.current.firstChild?.offsetHeight || 140;
        laptopInternalScrollRef.current.scrollTo({
          top: calculatedIndex * laptopFeedItemHeight,
          behavior: "smooth"
        });
      }
    }
    
    // Clear out latch lock seamlessly
    clearTimeout(window.scrollTimeoutTrack);
    window.scrollTimeoutTrack = setTimeout(() => { isScrollingRef.current = null; }, 150);
  };

  // Mechanism 2: When Internal Laptop Screen Scrolls -> Update External Panels Position
  const handleLaptopInternalScroll = (e) => {
    if (isScrollingRef.current === "external") return;
    isScrollingRef.current = "laptop";

    const container = e.currentTarget;
    const scrollTop = container.scrollTop;
    const feedItemHeight = container.firstChild?.offsetHeight || 140;
    const calculatedIndex = Math.round(scrollTop / feedItemHeight);

    if (products[calculatedIndex] && products[calculatedIndex].id !== activeId) {
      setActiveId(products[calculatedIndex].id);

      // Mirror the precise scroll out to external descriptive grid panel 
      if (externalPanelRef.current) {
        const externalCardHeight = externalPanelRef.current.firstChild?.offsetHeight || 220;
        externalPanelRef.current.scrollTo({
          top: calculatedIndex * externalCardHeight,
          behavior: "smooth"
        });
      }
    }

    clearTimeout(window.scrollTimeoutTrack);
    window.scrollTimeoutTrack = setTimeout(() => { isScrollingRef.current = null; }, 150);
  };

  // Click Handler to easily shift focus manual targeting
  const handleManualSelect = (id, idx) => {
    setActiveId(id);
    isScrollingRef.current = "manual";
    
    if (externalPanelRef.current) {
      const cardH = externalPanelRef.current.firstChild?.offsetHeight || 220;
      externalPanelRef.current.scrollTo({ top: idx * cardH, behavior: "smooth" });
    }
    if (laptopInternalScrollRef.current) {
      const feedH = laptopInternalScrollRef.current.firstChild?.offsetHeight || 140;
      laptopInternalScrollRef.current.scrollTo({ top: idx * feedH, behavior: "smooth" });
    }
    setTimeout(() => { isScrollingRef.current = null; }, 300);
  };

  const currentDisplay = products.find((p) => p.id === activeId) || products[0];

  return (
    <section className="section-deep section-pad-lg">
      <div className="content-container">
        
        <div className="section-header">
          <h2 className="section-header__title">
            Meet The <span className="highlight">Operating System</span>
          </h2>
          <p className="section-header__sub">
            Each product solves a specific problem. <span className="highlight">Together they create an unfair advantage.</span>
          </p>
        </div>

        {/* --- DUAL INTERACTIVE AUTO-COUPLING GRID VIEW --- */}
        <div className="hub-sync-layout">
          
          {/* LEFT SCROLLING PANEL */}
          <div 
            className="hub-cards-panel scroll-engine-container" 
            ref={externalPanelRef}
            onScroll={handleExternalScroll}
          >
            {products.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  onClick={() => handleManualSelect(p.id, idx)}
                  className={`pr-card synced-card-node ${activeId === p.id ? "node-active" : ""}`}
                  style={{
                    "--node-accent": p.accent,
                    boxShadow: activeId === p.id ? `0 12px 30px -5px ${p.accent}20` : "none"
                  }}
                >
                  <div className="pr-card-inner">
                    <div className="pr-info">
                      <div className="pr-icon-wrap" style={{ background: `${p.accent}15` }}>
                        <Icon size={16} style={{ color: p.accent }} />
                      </div>
                      <h4 className="pr-name">{p.name}</h4>
                      <p className="pr-tagline" style={{ color: p.accent }}>{p.tagline}</p>
                      <p className="pr-desc">{p.desc}</p>
                    </div>
                    
                    <div className="preview-box">
                      {p.previewType === "social" && (
                        <div className="preview-social">
                          <div className="preview-badge">JUST LISTED</div>
                          <div className="preview-photo" />
                          <span>1234 Oakridge Drive • $485,000</span>
                        </div>
                      )}
                      {p.previewType === "voice" && (
                        <div className="preview-voice">
                          <div className="preview-label">New Lead</div>
                          <div className="preview-call" style={{ color: p.accent }}>Calling in 12s</div>
                          <PhoneCall size={12} color="#FFFFFF" style={{ background: p.accent, borderRadius: "50%", padding: 5 }} />
                        </div>
                      )}
                      {p.previewType === "intel" && (
                        <div className="preview-intel">
                          <div style={{ fontWeight: 700, color: p.accent, marginBottom: 4, fontSize: 9 }}>Buyer Insights</div>
                          <div className="preview-row"><span>Viewed</span><span>8 Listings</span></div>
                          <div className="preview-bar"><div className="preview-bar-fill" style={{ width: "92%", background: p.accent }} /></div>
                        </div>
                      )}
                      {p.previewType === "leads" && (
                        <div className="preview-leads">
                          <div style={{ fontWeight: 600, color: "#1C3D72", marginBottom: 4, fontSize: 9 }}>New Opportunities</div>
                          <div className="preview-row"><span>Expired</span><span style={{ color: p.accent }}>High</span></div>
                        </div>
                      )}
                      {p.previewType === "blog" && (
                        <div className="preview-blog">
                          <div style={{ fontSize: 8, color: p.accent, fontWeight: 700, marginBottom: 2 }}>NEW BLOG POST</div>
                          <div className="preview-photo" style={{ height: 35, marginBottom: 4 }} />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="pr-metrics">
                    {p.metrics.map((m, j) => (
                      <div key={j}>
                        <div className="pr-metric-label">{m.label}</div>
                        <div className="pr-metric-value">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT STICKY WINDOW: LAPTOP HOUSING COUPLER */}
          <div className="hub-laptop-view-wrapper">
            <div className="sticky-laptop-container">
              
              <div className="laptop-hardware-frame">
                <img 
                  src={laptopImg} 
                  alt="Ecosystem Hardware Display" 
                  className="hardware-shell"
                />

                {/* --- IMMERSIVE LAPTOP HIGH-VISIBILITY VIEWPORT --- */}
                <div className="laptop-screen-glass-window">
                  <div className="dashboard-os-header" style={{ borderLeftColor: currentDisplay.accent }}>
                    <div className="os-window-dots">
                      <span style={{ background: currentDisplay.accent }}></span>
                      <span></span>
                      <span></span>
                    </div>
                    <div className="os-address-bar">https://system.core.ai/twin-scroll-mesh</div>
                  </div>

                  {/* INTERNAL SCROLL MATRIX */}
                  <div 
                    className="dashboard-screen-scroll-container"
                    ref={laptopInternalScrollRef}
                    onScroll={handleLaptopInternalScroll}
                  >
                    {products.map((p, idx) => (
                      <div 
                        key={p.id}
                        className={`laptop-screen-feed-item ${activeId === p.id ? "feed-item-focused" : ""}`}
                        style={{ "--item-accent": p.accent }}
                        onClick={() => handleManualSelect(p.id, idx)}
                      >
                        <div className="feed-header-wrap">
                          <span className="feed-live-dot" />
                          <h5 className="feed-item-title">{p.screenMock.title}</h5>
                        </div>
                        <div className="feed-item-stat">{p.screenMock.stat}</div>
                        <p className="feed-item-log">● {p.screenMock.status}</p>
                        
                        <div className="feed-chart-bar-container">
                          <div className="feed-chart-fill" style={{ width: activeId === p.id ? "88%" : "25%", background: p.accent }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* High Fidelity Screen Interface Base bar */}
                  <div className="laptop-internal-navbar">
                    <span className="nav-pill active-pill" style={{ color: currentDisplay.accent }}>Core Monitoring active</span>
                    <span className="nav-pill">v2.06</span>
                  </div>
                </div>

              </div>

              {/* Dynamic ambient color glow output */}
              <div className="hardware-ambient-glow" style={{ background: `radial-gradient(circle, ${currentDisplay.accent}20 0%, transparent 70%)` }} />
            </div>
          </div>

        </div>

        {/* Footer info banner */}
        <div className="pr-footer">
          <div className="pr-footer-left">
            <Cpu size={18} color="#F83A3A" />
            <span>Six engines. One system. Unlimited growth.</span>
          </div>
          <div className="pr-footer-badges">
            <span><Zap size={14} color="#2D7FA7" /> Works 24/7</span>
            <span><Cpu size={14} color="#2D7FA7" /> Fully Automated</span>
            <span><BarChart3 size={14} color="#2D7FA7" /> Tracks Everything</span>
            <span><ShieldCheck size={14} color="#2D7FA7" /> Always Compliant</span>
          </div>
        </div>

      </div>
    </section>
  );
}