import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, MapPin, Building2, UserCheck, ArrowRight, Smartphone } from "lucide-react";
import "../pages-css/BuiltFor.css";

const useCases = [
  {
    id: 1,
    title: "1. Business Growth Seekers",
    subtitle: "Jo apne business me non-stop progress search kar rahe hain.",
    desc: "Automate your lead generation pipelines, track conversion rates in real-time, and scale revenue performance through automated workflows.",
    accent: "#f97316",
    screenContent: {
      title: "Growth Dashboard",
      metric: "+184% Revenue",
      subText: "AI Autopilot Running"
    }
  },
  {
    id: 2,
    title: "2. Hyper-Local Property Hunters",
    subtitle: "Jo zip code dalne se live property ka pata laga rahe hain.",
    desc: "Enter any target zip code to instantly fetch off-market listings, map matching buyer patterns, and analyze immediate neighborhood intent.",
    accent: "#2D7FA7",
    screenContent: {
      title: "Zip Property Radar",
      metric: "📍 90210 Radar",
      subText: "24 Active Matches Found"
    }
  },
  {
    id: 3,
    title: "3. Enterprise & Agency Owners",
    subtitle: "Jo multi-agent teams aur large clients manage karte hain.",
    desc: "Route incoming voice calls to active desks globally in under 60 seconds while monitoring multi-channel system health on a single window.",
    accent: "#a855f7",
    screenContent: {
      title: "Agency Router",
      metric: "12 Desks Active",
      subText: "Avg Routing: 14 seconds"
    }
  },
  {
    id: 4,
    title: "4. Independent Solo Agents",
    subtitle: "Jo akele bina team ke pura digital real estate empire handle karte hain.",
    desc: "Let AI take over content writing, scheduling, and constant follow-ups so you can remain in the field closing major high-ticket transactions.",
    accent: "#0ea5e9",
    screenContent: {
      title: "Solo Agent Engine",
      metric: "10x Automation",
      subText: "All Systems Verified"
    }
  }
];

export default function BuiltForMobile() {
  // Keeping track of which block is currently selected/hovered to reflect on mobile screen
  const [activeTab, setActiveTab] = useState(1);
  const [zipInput, setZipInput] = useState("");
  const [zipFeedback, setZipFeedback] = useState(null);

  const activeData = useCases.find((u) => u.id === activeTab) || useCases[0];

  const simulationZipSearch = (e) => {
    e.preventDefault();
    if (zipInput.trim()) {
      setZipFeedback(`Showing ${Math.floor(Math.random() * 30) + 10} Properties around ${zipInput}!`);
    }
  };

  return (
    <section className="bfm-section section-pad-lg">
      <div className="content-container bfm-flex-container">
        
        {/* ==========================================================================
           LEFT SIDE: STICKY INTERACTIVE SMARTPHONE (As seen in mobile2.png)
           ========================================================================== */}
        <div className="bfm-left-sticky">
          <div className="phone-device-wrapper">
            <div className="phone-frame">
              {/* Speaker Notch */}
              <div className="phone-notch" />
              
              {/* Internal Screen Content */}
              <div className="phone-screen">
                
                {/* Phone Status Bar Simulation */}
                <div className="phone-status-bar">
                  <span className="time-mock">09:41</span>
                  <div className="status-icons-mock">📶 🪫</div>
                </div>

                {/* Simulated Stack Rows inside Phone screen linked with right-side cards */}
                <div className="phone-app-layout">
                  <div className="app-header-title">Operating System</div>
                  
                  <div className="phone-interactive-rows-stack">
                    {useCases.map((uc) => (
                      <div 
                        key={uc.id} 
                        className={`phone-row-strip ${activeTab === uc.id ? "active-strip" : ""}`}
                        style={{ "--strip-accent": uc.accent }}
                        onClick={() => setActiveTab(uc.id)}
                      >
                        <div className="strip-indicator-dot" />
                        <div className="strip-text-skeleton">{uc.title.split(".")[1]}</div>
                      </div>
                    ))}
                  </div>

                  {/* Active Screen View Window */}
                  <div className="phone-live-display-window" style={{ borderColor: activeData.accent }}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="live-view-content"
                      >
                        <div className="live-view-badge" style={{ background: activeData.accent }}>
                          {activeData.screenContent.title}
                        </div>
                        <div className="live-view-metric">{activeData.screenContent.metric}</div>
                        <div className="live-view-sub">{activeData.screenContent.subText}</div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                </div>

              </div>
            </div>
            {/* Phone Base shadow */}
            <div className="phone-ground-shadow" />
          </div>
        </div>

        {/* ==========================================================================
           RIGHT SIDE: CONTENT SCROLL/HOVER CARDS (Linked pointers as wireframe)
           ========================================================================== */}
        <div className="bfm-right-scroll-flow">
          <div className="bfm-intro">
            <span className="bfm-tag">APPLICATIONS</span>
            <h2 className="bfm-main-heading">Who Powers Their Business With This OS?</h2>
            <p className="bfm-sub-heading">Hover or click on any segment to see how the system coordinates inside the ecosystem live.</p>
          </div>

          <div className="bfm-cards-stack">
            {useCases.map((uc) => (
              <div
                key={uc.id}
                className={`bfm-desc-card ${activeTab === uc.id ? "card-highlighted" : ""}`}
                style={{ "--card-border-color": uc.accent }}
                onMouseEnter={() => setActiveTab(uc.id)}
                onClick={() => setActiveTab(uc.id)}
              >
                <div className="card-connector-line" style={{ background: uc.accent }} />
                
                <h3 className="card-use-title" style={{ color: activeTab === uc.id ? uc.accent : "#1c3d72" }}>
                  {uc.title}
                </h3>
                <h4 className="card-use-subtitle">{uc.subtitle}</h4>
                <p className="card-use-desc">{uc.desc}</p>

                {/* Injecting special zip finder logic card utility specifically inside block 2 */}
                {uc.id === 2 && (
                  <div className="card-embedded-widget">
                    <form onSubmit={simulationZipSearch} className="embed-zip-form">
                      <input 
                        type="text" 
                        placeholder="Enter target zip code..." 
                        value={zipInput} 
                        onChange={(e) => setZipInput(e.target.value)}
                        className="embed-input"
                      />
                      <button type="submit" className="embed-btn" style={{ background: uc.accent }}>
                        Search Properties <ArrowRight size={14} />
                      </button>
                    </form>
                    {zipFeedback && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="embed-success-msg">
                        {zipFeedback}
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}