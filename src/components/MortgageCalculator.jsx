import { useState, useEffect } from "react";
import { BANK_RATES } from "../data/properties";

function fmt(n) {
  return "₱" + Math.round(n).toLocaleString("en-PH");
}

export default function MortgageCalculator({ defaultPrice = 5000000 }) {
  const [bankId, setBankId] = useState("pagibig");
  const [price, setPrice] = useState(defaultPrice);
  const [downPct, setDownPct] = useState(20);
  const [term, setTerm] = useState(20);

  useEffect(() => { setPrice(defaultPrice); }, [defaultPrice]);

  const bank = BANK_RATES.find(b => b.id === bankId);
  const loanAmt = price * (1 - downPct / 100);
  const monthlyRate = bank.rate / 100 / 12;
  const n = Math.min(term, bank.maxTerm) * 12;
  const monthly = loanAmt * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  const totalPay = monthly * n;
  const totalInterest = totalPay - loanAmt;

  return (
    <div>
      <div className="calc-banks">
        {BANK_RATES.map(b => (
          <button key={b.id} className={`bank-btn ${bankId === b.id ? "active" : ""}`}
            onClick={() => { setBankId(b.id); setTerm(Math.min(term, b.maxTerm)); }}>
            {b.logo} {b.name}
          </button>
        ))}
      </div>
      <p className="bank-rate-note">{bank.note} · {bank.rate}% p.a. · Max {bank.maxTerm} yrs</p>

      <div className="slider-group" style={{ marginTop: 16 }}>
        <div className="slider-label">
          <span>Property Price</span>
          <span className="slider-val">{fmt(price)}</span>
        </div>
        <input type="range" min={500000} max={100000000} step={100000}
          value={price} onChange={e => setPrice(+e.target.value)} />
      </div>

      <div className="slider-group">
        <div className="slider-label">
          <span>Down Payment</span>
          <span className="slider-val">{downPct}% · {fmt(price * downPct / 100)}</span>
        </div>
        <input type="range" min={10} max={50} step={5}
          value={downPct} onChange={e => setDownPct(+e.target.value)} />
      </div>

      <div className="slider-group">
        <div className="slider-label">
          <span>Loan Term</span>
          <span className="slider-val">{Math.min(term, bank.maxTerm)} years</span>
        </div>
        <input type="range" min={1} max={bank.maxTerm} step={1}
          value={Math.min(term, bank.maxTerm)} onChange={e => setTerm(+e.target.value)} />
      </div>

      <div className="calc-result">
        <div className="result-monthly">{fmt(monthly)}</div>
        <div className="result-label">estimated monthly amortization</div>
        <div className="result-breakdown">
          <div className="result-item">
            <div className="result-item-val">{fmt(loanAmt)}</div>
            <div className="result-item-label">Loan Amount</div>
          </div>
          <div className="result-item">
            <div className="result-item-val">{fmt(totalInterest)}</div>
            <div className="result-item-label">Total Interest</div>
          </div>
          <div className="result-item">
            <div className="result-item-val">{fmt(totalPay)}</div>
            <div className="result-item-label">Total Payment</div>
          </div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: "#94a3b8", marginTop: 10 }}>
        * Rates are indicative as of 2025. Actual rates subject to bank approval and prevailing conditions.
      </p>
    </div>
  );
}
