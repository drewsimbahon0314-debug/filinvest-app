import { useState } from "react";
import MortgageCalculator from "./MortgageCalculator";

export default function PropertyDrawer({ property, onClose }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [tab, setTab] = useState("overview"); // overview | calculator | compare

  const images = property.images || [];
  const units = property.units || [];
  const amenities = property.amenities || [];
  const highlights = property.highlights || [];
  const compareItems = property.competitor?.items || [];
  const defaultPrice = selectedUnit ? selectedUnit.price : (units[0]?.price || 5000000);

  const tabStyle = (t) => ({
    padding: "10px 16px", border: "none", background: tab === t ? "#003087" : "#f8fafc",
    color: tab === t ? "#fff" : "#64748b", fontWeight: 700, fontSize: 13,
    cursor: "pointer", borderBottom: tab === t ? "2px solid #C9A84C" : "2px solid transparent",
    fontFamily: "Inter, sans-serif",
  });

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="drawer-close">
          <div>
            <h3>{property.brand}</h3>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{property.tier} · {property.priceRange}</div>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {/* Gallery */}
        {images.length > 0 && (
          <>
            <img className="gallery-main" src={images[imgIdx]} alt={property.brand} />
            <div className="gallery-thumbs">
              {images.map((img, i) => (
                <img key={i} className={`gallery-thumb ${imgIdx === i ? "active" : ""}`}
                  src={img} alt="" onClick={() => setImgIdx(i)} />
              ))}
            </div>
          </>
        )}

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #e2e8f0" }}>
          <button style={tabStyle("overview")} onClick={() => setTab("overview")}>Overview</button>
          <button style={tabStyle("calculator")} onClick={() => setTab("calculator")}>💰 Calculator</button>
          <button style={tabStyle("compare")} onClick={() => setTab("compare")}>📊 Compare</button>
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <>
            {/* Tagline */}
            <div style={{ padding: "16px 20px", background: "#E8EEF8", borderBottom: "1px solid #e2e8f0" }}>
              <p style={{ fontSize: 15, color: "#003087", fontWeight: 600 }}>{property.tagline}</p>
              <p style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                📍 {(property.locations || []).join(" · ")}
              </p>
            </div>

            {/* Highlights */}
            <div className="drawer-section">
              <h4>✨ Why Choose {property.brand}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {highlights.map((h, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, fontSize: 13, color: "#334155" }}>
                    <span style={{ color: "#C9A84C", fontWeight: 700 }}>✓</span> {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Units */}
            {units.length > 0 && (
              <div className="drawer-section">
                <h4>Unit Types</h4>
                <div className="units-grid">
                  {units.map((u, i) => (
                    <div key={i} className={`unit-card ${selectedUnit === u ? "active" : ""}`}
                      onClick={() => { setSelectedUnit(u); setTab("calculator"); }}>
                      <div className="unit-type">{u.type}</div>
                      <div className="unit-size">{u.size}{u.beds > 0 ? ` · ${u.beds}BR ${u.baths}BA` : ""}</div>
                      <div className="unit-price">₱{(u.price / 1000000).toFixed(1)}M+</div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 8 }}>Click a unit to auto-fill the mortgage calculator</p>
              </div>
            )}

            {/* Amenities */}
            <div className="drawer-section">
              <h4>Amenities</h4>
              <div className="amenity-list">
                {amenities.map((a, i) => (
                  <span key={i} className="amenity-tag">{a}</span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* CALCULATOR TAB */}
        {tab === "calculator" && (
          <div className="drawer-section">
            <h4>Mortgage Calculator</h4>
            {selectedUnit && (
              <div style={{ background: "#E8EEF8", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#003087" }}>
                Selected: <strong>{selectedUnit.type}</strong> · {selectedUnit.size} · ₱{(selectedUnit.price / 1000000).toFixed(1)}M
              </div>
            )}
            <MortgageCalculator defaultPrice={defaultPrice} />
          </div>
        )}

        {/* COMPARE TAB */}
        {tab === "compare" && (
          <div className="drawer-section">
            <h4>vs. {property.competitor?.name}</h4>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="filinvest-col">Filinvest</th>
                  <th>{property.competitor?.name}</th>
                </tr>
              </thead>
              <tbody>
                {compareItems.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{row.feature}</td>
                    <td className="filinvest-col">
                      {row.filinvest}
                      {row.winner === "filinvest" && <span className="winner-badge">✓ Better</span>}
                      {row.winner === "tie" && <span className="tie-badge">≈ Tie</span>}
                    </td>
                    <td style={{ color: "#64748b" }}>{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 16, padding: "12px 14px", background: "#E8EEF8", borderRadius: 10, fontSize: 13, color: "#003087" }}>
              <strong>🏆 Filinvest wins</strong> in {compareItems.filter(r => r.winner === "filinvest").length} out of {compareItems.length} categories vs {property.competitor?.name}.
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{ padding: "20px", borderTop: "2px solid #C9A84C", background: "#f8fafc" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#001A4D", marginBottom: 12 }}>Interested in {property.brand}?</p>
          <div className="cta-row">
            <a className="cta-wa" href={`https://wa.me/?text=Hi! I'm interested in ${property.brand} by Filinvest.`}>
              💬 WhatsApp
            </a>
            <a className="cta-vb" href="viber://chat">
              📱 Viber
            </a>
          </div>
          <button
            onClick={onClose}
            style={{ width: "100%", padding: "12px", borderRadius: 10, border: "2px solid #003087", background: "#fff", color: "#003087", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
            Submit a Full Inquiry →
          </button>
        </div>
      </div>
    </div>
  );
}
