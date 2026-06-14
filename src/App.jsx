import { useState } from "react";
import "./App.css";
import { PROPERTY_BRANDS } from "./data/properties";
import PropertyDrawer from "./components/PropertyDrawer";
import InquiryForm from "./components/InquiryForm";

const TABS = ["Properties", "Get a Quote"];

export default function App() {
  const [activeTab, setActiveTab] = useState("Properties");
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <div className="nav-logo-mark">F</div>
          <span className="nav-brand">Filinvest <span>Land</span></span>
        </div>
        <div className="nav-tabs">
          {TABS.map(t => (
            <button key={t} className={`nav-tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-eyebrow">Philippines' Most Trusted Developer</div>
        <h1>Build Your Future<br />with <em>Filinvest Land</em></h1>
        <p className="hero-sub">From affordable condos to luxury townships — discover 50+ years of building communities across the Philippines.</p>
        <div className="hero-stats">
          <div className="hero-stat"><div className="hero-stat-num">50+</div><div className="hero-stat-label">Years Building</div></div>
          <div className="hero-stat"><div className="hero-stat-num">582ha</div><div className="hero-stat-label">Township Land</div></div>
          <div className="hero-stat"><div className="hero-stat-num">200+</div><div className="hero-stat-label">ECOZONE Locators</div></div>
          <div className="hero-stat"><div className="hero-stat-num">5</div><div className="hero-stat-label">Property Brands</div></div>
        </div>
      </div>

      {/* MOBILE TAB BAR */}
      <div style={{ display:"flex", background:"#fff", borderBottom:"2px solid #e2e8f0", position:"sticky", top:64, zIndex:99 }}>
        {TABS.map(t => (
          <button key={t}
            onClick={() => setActiveTab(t)}
            style={{ flex:1, padding:"14px 8px", border:"none", background: activeTab===t ? "#E8EEF8" : "#fff", color: activeTab===t ? "#003087" : "#64748b", fontWeight:700, fontSize:12, cursor:"pointer", borderBottom: activeTab===t ? "2px solid #C9A84C" : "2px solid transparent", fontFamily:"Inter, sans-serif" }}>
            {t}
          </button>
        ))}
      </div>

      {/* PROPERTIES TAB */}
      {activeTab === "Properties" && (
        <div className="section">
          <h2 className="section-title">Our Property Portfolio</h2>
          <p className="section-sub">Click any property to view gallery, unit details, mortgage calculator, and competitive comparison.</p>
          <div className="property-grid">
            {PROPERTY_BRANDS.map(p => (
              <div key={p.id} className="property-card" onClick={() => setSelectedProperty(p)}>
                <img className="card-image" src={p.images[0]} alt={p.brand} />
                <div className="card-body">
                  <span className="card-tier" style={{ background: p.color + "20", color: p.color }}>{p.tier}</span>
                  <div className="card-brand">{p.brand}</div>
                  <div className="card-tagline">{p.tagline}</div>
                  <div className="card-price">{p.priceRange}</div>
                  <div className="card-locations">📍 {p.locations.slice(0, 2).join(" · ")}{p.locations.length > 2 ? " +" + (p.locations.length - 2) + " more" : ""}</div>
                </div>
                <div className="card-footer">
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {p.amenities.slice(0,2).map(a => <span key={a} style={{ fontSize:11, color:"#94a3b8" }}>· {a}</span>)}
                  </div>
                  <div className="card-cta">View Details →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* GET A QUOTE TAB */}
      {activeTab === "Get a Quote" && <InquiryForm />}

      {/* PROPERTY DRAWER */}
      {selectedProperty && (
        <PropertyDrawer property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      )}

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 <strong>Filinvest Land, Inc.</strong> All rights reserved.</p>
        <p style={{ marginTop:6 }}>DHSUD Licensed · PRC Accredited Brokers · PEZA Registered</p>
      </footer>
    </div>
  );
}
