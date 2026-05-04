import { useState } from "react";

const fmt = (n) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function App() {
  const [amount, setAmount] = useState(50000);
  const [factor, setFactor] = useState(1.35);
  const [months, setMonths] = useState(6);
  const [view, setView] = useState("daily");
  const [hasPayoff, setHasPayoff] = useState(false);
  const [payoffAmount, setPayoffAmount] = useState("");
  const [originationFee, setOriginationFee] = useState(0);
  const [brokerFee, setBrokerFee] = useState(0);

  const payback = amount * factor;
  const cost = payback - amount;
  const daily = payback / (months * 30);
  const weekly = payback / (months * 4.33);
  const monthly = payback / months;
  const paymentValue = view === "daily" ? daily : view === "weekly" ? weekly : monthly;
  const paymentLabel = view === "daily" ? "Daily Payment" : view === "weekly" ? "Weekly Payment" : "Monthly Payment";

  const origFeeAmount = amount * (originationFee / 100);
  const brokerFeeAmount = amount * (brokerFee / 100);
  const totalFees = origFeeAmount + brokerFeeAmount;
  const payoffVal = hasPayoff ? parseFloat(payoffAmount) || 0 : 0;
  const merchantReceives = amount - totalFees - payoffVal;

  const sliderStyle = {
    width: "100%",
    accentColor: "#e8c97e",
    cursor: "pointer",
    height: "4px",
    marginTop: "10px",
  };

  const labelStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "4px",
  };

  const labelText = {
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#888",
  };

  const labelValue = {
    fontSize: "14px",
    fontWeight: "700",
    color: "#f0f0f0",
  };

  const tabStyle = (active) => ({
    flex: 1,
    padding: "10px",
    background: active ? "#e8c97e" : "#1a1a1a",
    color: active ? "#0a0a0a" : "#666",
    border: "1px solid " + (active ? "#e8c97e" : "#2a2a2a"),
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "all 0.15s ease",
  });

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    fontSize: "15px",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
    background: "#111",
    color: "#f0f0f0",
    outline: "none",
    boxSizing: "border-box",
    marginTop: "8px",
  };

  const sectionLabel = {
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#555",
    marginBottom: "16px",
    paddingBottom: "10px",
    borderBottom: "1px solid #1e1e1e",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      padding: "24px",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "500px",
        background: "#141414",
        borderRadius: "16px",
        border: "1px solid #222",
        padding: "40px 36px",
      }}>

        {/* Header */}
        <div style={{ marginBottom: "36px" }}>
          <p style={{ color: "#555", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0 }}>Skive</p>
          <h1 style={{ color: "#f0f0f0", fontSize: "26px", fontWeight: "normal", margin: "6px 0 0" }}>MCA Loan Calculator</h1>
        </div>

        {/* Sliders */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "36px" }}>
          <div>
            <div style={labelStyle}>
              <span style={labelText}>Loan Amount</span>
              <span style={labelValue}>{fmt(amount)}</span>
            </div>
            <input type="range" min="5000" max="500000" step="5000"
              value={amount} onChange={(e) => setAmount(Number(e.target.value))} style={sliderStyle} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
              <span style={{ fontSize: "11px", color: "#444" }}>$5K</span>
              <span style={{ fontSize: "11px", color: "#444" }}>$500K</span>
            </div>
          </div>

          <div>
            <div style={labelStyle}>
              <span style={labelText}>Factor Rate</span>
              <span style={labelValue}>{factor.toFixed(2)}x</span>
            </div>
            <input type="range" min="1.10" max="1.50" step="0.01"
              value={factor} onChange={(e) => setFactor(Number(e.target.value))} style={sliderStyle} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
              <span style={{ fontSize: "11px", color: "#444" }}>1.10</span>
              <span style={{ fontSize: "11px", color: "#444" }}>1.50</span>
            </div>
          </div>

          <div>
            <div style={labelStyle}>
              <span style={labelText}>Term</span>
              <span style={labelValue}>{months} months</span>
            </div>
            <input type="range" min="1" max="24" step="1"
              value={months} onChange={(e) => setMonths(Number(e.target.value))} style={sliderStyle} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
              <span style={{ fontSize: "11px", color: "#444" }}>1 mo</span>
              <span style={{ fontSize: "11px", color: "#444" }}>24 mo</span>
            </div>
          </div>
        </div>

        {/* Fees */}
        <div style={{ marginBottom: "28px" }}>
          <p style={sectionLabel}>Fees</p>
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}>
              <div style={labelStyle}>
                <span style={labelText}>Origination</span>
                <span style={{ fontSize: "13px", color: "#e8c97e", fontWeight: "600" }}>{originationFee}%</span>
              </div>
              <input type="range" min="0" max="10" step="0.25"
                value={originationFee} onChange={(e) => setOriginationFee(Number(e.target.value))} style={sliderStyle} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                <span style={{ fontSize: "11px", color: "#444" }}>0%</span>
                <span style={{ fontSize: "11px", color: "#444" }}>10%</span>
              </div>
              <p style={{ fontSize: "12px", color: "#444", margin: "6px 0 0" }}>{fmt(origFeeAmount)}</p>
            </div>
            <div style={{ width: "1px", background: "#1e1e1e" }} />
            <div style={{ flex: 1 }}>
              <div style={labelStyle}>
                <span style={labelText}>Broker Fee</span>
                <span style={{ fontSize: "13px", color: "#e8c97e", fontWeight: "600" }}>{brokerFee}%</span>
              </div>
              <input type="range" min="0" max="15" step="0.25"
                value={brokerFee} onChange={(e) => setBrokerFee(Number(e.target.value))} style={sliderStyle} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                <span style={{ fontSize: "11px", color: "#444" }}>0%</span>
                <span style={{ fontSize: "11px", color: "#444" }}>15%</span>
              </div>
              <p style={{ fontSize: "12px", color: "#444", margin: "6px 0 0" }}>{fmt(brokerFeeAmount)}</p>
            </div>
          </div>
        </div>

        {/* Loan Payoff */}
        <div style={{ marginBottom: "28px" }}>
          <p style={sectionLabel}>Loan Payoff</p>
          <div
            onClick={() => setHasPayoff(!hasPayoff)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <div style={{
              width: "44px",
              height: "24px",
              borderRadius: "12px",
              background: hasPayoff ? "#e8c97e" : "#2a2a2a",
              position: "relative",
              transition: "background 0.2s ease",
              flexShrink: 0,
            }}>
              <div style={{
                position: "absolute",
                top: "3px",
                left: hasPayoff ? "23px" : "3px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: hasPayoff ? "#0a0a0a" : "#555",
                transition: "left 0.2s ease",
              }} />
            </div>
            <span style={{ fontSize: "13px", color: "#888" }}>Paying off an existing loan</span>
          </div>

          {hasPayoff && (
            <div style={{ marginTop: "16px" }}>
              <label style={{ ...labelText, display: "block", marginBottom: "2px" }}>Payoff Amount</label>
              <input
                type="number"
                placeholder="e.g. 15000"
                value={payoffAmount}
                onChange={(e) => setPayoffAmount(e.target.value)}
                style={inputStyle}
              />
            </div>
          )}
        </div>

        {/* Payment Toggle */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          {["daily", "weekly", "monthly"].map((v) => (
            <button key={v} onClick={() => setView(v)} style={tabStyle(view === v)}>{v}</button>
          ))}
        </div>

        {/* Results */}
        <div style={{
          background: "#0f0f0f",
          borderRadius: "12px",
          border: "1px solid #1e1e1e",
          padding: "24px",
        }}>
          <div style={{ marginBottom: "20px" }}>
            <p style={{ color: "#555", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 4px" }}>
              {paymentLabel}
            </p>
            <p style={{ color: "#e8c97e", fontSize: "36px", fontWeight: "700", margin: 0 }}>
              {fmt(paymentValue)}
            </p>
          </div>

          <div style={{ borderTop: "1px solid #1e1e1e", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { label: "Total Payback", value: fmt(payback) },
              { label: "Total Cost", value: fmt(cost) },
              { label: "Total Fees", value: fmt(totalFees) },
              ...(hasPayoff && payoffVal > 0 ? [{ label: "Loan Payoff", value: fmt(payoffVal) }] : []),
              { label: "Merchant Receives", value: fmt(merchantReceives), highlight: true },
            ].map(({ label, value, highlight }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: highlight ? "#f0f0f0" : "#555", fontSize: "13px", fontWeight: highlight ? "600" : "400" }}>{label}</span>
                <span style={{ color: highlight ? "#e8c97e" : "#f0f0f0", fontSize: highlight ? "16px" : "13px", fontWeight: "600" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}