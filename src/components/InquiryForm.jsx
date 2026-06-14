import { useState } from "react";
import { LOCATIONS, FILINVEST_COLORS } from "../data/properties";

const PROPERTY_TYPES = [
  { id: "condo", label: "Condo Unit", icon: "🏢" },
  { id: "house", label: "House & Lot", icon: "🏡" },
  { id: "lot", label: "Lot Only", icon: "📐" },
  { id: "townhouse", label: "Townhouse", icon: "🏘️" },
  { id: "commercial", label: "Commercial", icon: "🏬" },
  { id: "industrial", label: "Industrial", icon: "🏭" },
];
const BUDGETS = ["Below ₱1M","₱1M – ₱3M","₱3M – ₱5M","₱5M – ₱10M","₱10M – ₱20M","Above ₱20M"];
const FINANCING = ["Pag-IBIG","Bank Loan","In-house Financing","Cash / Full Payment","Not sure yet"];
const STEPS = ["Property","Budget","Contact"];

export default function InquiryForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ propertyType:"", location:"", budget:"", financing:"", name:"", phone:"", email:"", isOFW:false, message:"" });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canNext = () => {
    if (step === 0) return form.propertyType && form.location;
    if (step === 1) return form.budget && form.financing;
    if (step === 2) return form.name && form.phone;
  };

  const handleSubmit = async () => {
    if (!canNext()) return;
    // Here you would POST to your backend / Supabase / Google Sheets
    // e.g. await fetch('/api/leads', { method: 'POST', body: JSON.stringify(form) });
    setSubmitted(true);
  };

  const progress = (step / STEPS.length) * 100;
  const gold = FILINVEST_COLORS.gold;
  const navy = FILINVEST_COLORS.navy;

  if (submitted) return (
    <div className="inquiry-wrap">
      <div className="inquiry-card">
        <div className="success-icon">✓</div>
        <h2 style={{ textAlign:"center", fontSize:24, color:"#001A4D", marginBottom:8, fontFamily:"Playfair Display, serif" }}>We'll be in touch!</h2>
        <p style={{ textAlign:"center", fontSize:14, color:"#64748b", marginBottom:20 }}>
          Thanks, <strong>{form.name}</strong>! A Filinvest consultant will reach you at <strong>{form.phone}</strong> within 24 hours.
        </p>
        <div className="summary-box">
          {[["Property Type", PROPERTY_TYPES.find(p=>p.id===form.propertyType)?.label],
            ["Location", form.location],["Budget", form.budget],["Financing", form.financing]]
            .map(([k,v]) => (
              <div key={k} className="summary-row">
                <span className="summary-label">{k}</span><span>{v}</span>
              </div>
            ))}
        </div>
        <div className="cta-row">
          <a className="cta-wa" href={`https://wa.me/?text=Hi Filinvest! My name is ${form.name} and I'm interested in a ${form.propertyType} in ${form.location}.`}>💬 WhatsApp Us</a>
          <a className="cta-vb" href="viber://chat">📱 Viber Us</a>
        </div>
        <button style={{ width:"100%", padding:"11px", borderRadius:10, border:"2px solid #e2e8f0", background:"#fff", fontSize:13, color:"#64748b", cursor:"pointer", fontFamily:"Inter, sans-serif" }}
          onClick={() => { setSubmitted(false); setStep(0); setForm({ propertyType:"", location:"", budget:"", financing:"", name:"", phone:"", email:"", isOFW:false, message:"" }); }}>
          Submit another inquiry
        </button>
      </div>
    </div>
  );

  return (
    <div className="inquiry-wrap">
      <div style={{ textAlign:"center", marginBottom:24 }}>
        <div style={{ fontSize:12, fontWeight:700, letterSpacing:3, color:gold, textTransform:"uppercase", marginBottom:8 }}>Ready to invest?</div>
        <h2 style={{ color:"#fff", fontFamily:"Playfair Display, serif", fontSize:28 }}>Find Your <em style={{ color:gold, fontStyle:"normal" }}>Perfect Property</em></h2>
      </div>

      <div className="inquiry-card">
        {/* Steps */}
        <div className="inquiry-steps">
          {STEPS.map((s, i) => (
            <div key={s} className="step-dot-wrap">
              <div className="step-dot-circle" style={{ background: i <= step ? navy : "#e2e8f0", color: i <= step ? "#fff" : "#94a3b8" }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span className="step-dot-label" style={{ color: i === step ? navy : "#94a3b8" }}>{s}</span>
            </div>
          ))}
          <div className="inquiry-track"><div className="inquiry-fill" style={{ width: `${progress}%` }} /></div>
        </div>

        {step === 0 && (
          <>
            <h3 className="inquiry-title">What are you looking for?</h3>
            <p className="inquiry-sub">Select a property type and your preferred location.</p>
            <div className="prop-grid">
              {PROPERTY_TYPES.map(p => (
                <button key={p.id} className={`prop-btn ${form.propertyType===p.id?"active":""}`} onClick={() => set("propertyType", p.id)}>
                  <span className="prop-icon">{p.icon}</span>
                  <span className="prop-label">{p.label}</span>
                </button>
              ))}
            </div>
            <label className="fi-label">Preferred Location</label>
            <select className="location-select" value={form.location} onChange={e => set("location", e.target.value)}>
              <option value="">Select a location…</option>
              {LOCATIONS.map(l => <option key={l}>{l}</option>)}
            </select>
            <div className="ofw-row" style={{ marginTop:16 }}>
              <input type="checkbox" id="ofw" checked={form.isOFW} onChange={e => set("isOFW", e.target.checked)} style={{ width:18, height:18, accentColor:navy, cursor:"pointer" }} />
              <label htmlFor="ofw" className="ofw-label">🌏 I am an OFW / buying from abroad</label>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h3 className="inquiry-title">What's your budget?</h3>
            <p className="inquiry-sub">Choose your price range and preferred financing.</p>
            <label className="fi-label">Budget Range</label>
            <div className="budget-list">
              {BUDGETS.map(b => (
                <button key={b} className={`list-choice ${form.budget===b?"active":""}`} onClick={() => set("budget", b)}>{b}</button>
              ))}
            </div>
            <label className="fi-label">Preferred Financing</label>
            <div className="financing-list">
              {FINANCING.map(f => (
                <button key={f} className={`list-choice ${form.financing===f?"active":""}`} onClick={() => set("financing", f)}>{f}</button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 className="inquiry-title">How can we reach you?</h3>
            <p className="inquiry-sub">A Filinvest consultant will contact you within 24 hours.</p>
            <label className="fi-label">Full Name *</label>
            <input className="fi-input" placeholder="Juan dela Cruz" value={form.name} onChange={e => set("name", e.target.value)} />
            <label className="fi-label">Mobile / Viber / WhatsApp *</label>
            <input className="fi-input" placeholder="+63 9XX XXX XXXX" value={form.phone} onChange={e => set("phone", e.target.value)} type="tel" />
            <label className="fi-label">Email (optional)</label>
            <input className="fi-input" placeholder="juan@email.com" value={form.email} onChange={e => set("email", e.target.value)} type="email" />
            <label className="fi-label">Additional notes (optional)</label>
            <textarea className="fi-textarea" placeholder="E.g. need near school, OFW returning in 2026, ready for Pag-IBIG…" value={form.message} onChange={e => set("message", e.target.value)} rows={3} />
          </>
        )}

        <div className="nav-row">
          {step > 0 && <button className="back-btn" onClick={() => setStep(s => s - 1)}>← Back</button>}
          <button className="next-btn" onClick={step < 2 ? () => setStep(s => s + 1) : handleSubmit} disabled={!canNext()}>
            {step < 2 ? "Next →" : "Submit Inquiry"}
          </button>
        </div>
        <p className="trust-note">🔒 Your details are private and only used to connect you with a Filinvest consultant.</p>
      </div>
    </div>
  );
}
